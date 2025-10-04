import { useState, useEffect } from 'react'
import Header from '@components/Header'
import './HomePage.scss'
import IPDetails from './IPDetails'
import HistoryList from './HistoryList'

function HomePage() {
  const [searchInput, setSearchInput] = useState('')
  const [currentGeo, setCurrentGeo] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const [history, setHistory] = useState([])
  const [selectedHistory, setSelectedHistory] = useState(new Set())

  const loadHistory = () => {
    const localHistory = JSON.parse(
      localStorage.getItem('searchHistory') || '[]'
    )
    setHistory(localHistory)
  }

  useEffect(() => {
    fetchGeoLocation()
    loadHistory()
  }, [])

  const handleSearch = () => {
    const ipPattern =
      /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/

    if (!searchInput.trim()) {
      setError('Please enter an IP address')
      return
    }

    if (!ipPattern.test(searchInput.trim())) {
      setError('Please enter a valid IP address')
      return
    }

    fetchGeoLocation(searchInput.trim())
  }

  const handleClear = () => {
    setSearchInput('')
    setError('')
    fetchGeoLocation()
  }

  const fetchGeoLocation = async (ip = '') => {
    setLoading(true)
    try {
      const url = import.meta.env.VITE_BACKEND_API + 'ipLookup/' + ip
      const response = await fetch(url)
      const data = await response.json()
      setCurrentGeo(data)

      if (data.loc === undefined) {
        throw new Error('Invalid IP address or location data not available')
      }

      if (ip) {
        const localHistory = JSON.parse(
          localStorage.getItem('searchHistory') || '[]'
        )

        const filteredHistory = localHistory.filter(
          (item) => item.ip !== data.ip
        )

        const updatedHistory = [data, ...filteredHistory]

        localStorage.setItem('searchHistory', JSON.stringify(updatedHistory))
        setHistory(updatedHistory)
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to fetch geolocation data'
      )
    } finally {
      setLoading(false)
    }
  }
  return (
    <>
      <Header />
      <main>
        <div id='details'>
          <div className='container'>
            <form action=''>
              <h2>Search IP Address</h2>
              <div className='input-group'>
                <input
                  type='text'
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault()
                      handleSearch()
                    }
                  }}
                  placeholder='Enter IP address (e.g., 8.8.8.8)'
                  disabled={loading}
                />
                <button id='search' onClick={handleSearch} disabled={loading}>
                  🔍︎ Search
                </button>
                <button id='clear' onClick={handleClear} disabled={loading}>
                  ✕ Clear
                </button>
              </div>
            </form>

            {error && <p className='error-message'>{error}</p>}
          </div>
          {currentGeo && <IPDetails data={currentGeo} />}
        </div>
        <HistoryList
          history={history}
          onSelect={(item) => setCurrentGeo(item)}
          onClear={() => {
            localStorage.removeItem('searchHistory')
            setHistory([])
          }}
        />
      </main>
    </>
  )
}

export default HomePage
