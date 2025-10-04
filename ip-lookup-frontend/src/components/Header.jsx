import React from 'react'
import './Header.scss'
import LocationLogo from '@assets/location.svg'

function Header() {
  return (
    <header>
      <div>
        <img src={LocationLogo} alt='' />
        <p>IP Lookup</p>
      </div>
      <p id='copyright'>© Bernadette Pomarca</p>
    </header>
  )
}

export default Header
