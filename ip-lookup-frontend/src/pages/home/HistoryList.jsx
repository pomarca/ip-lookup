// HistoryList.jsx
import React from 'react'
import './HistoryList.scss'

function HistoryList({ history, onSelect, onClear }) {
  if (!history || history.length === 0) {
    return (
      <div id='history-list' className='container'>
        <h2>Search History</h2>
        <p>No history yet.</p>
      </div>
    )
  }

  return (
    <div id='history-list' className='container '>
      <h2>Search History</h2>
      <ul>
        {history.map((item, index) => (
          <li key={index} onClick={() => onSelect(item)}>
            <strong>{item.ip}</strong> - {item.city}, {item.region} (
            {item.country})
          </li>
        ))}
      </ul>
      <button onClick={onClear}>✕ Clear History</button>
    </div>
  )
}

export default HistoryList
