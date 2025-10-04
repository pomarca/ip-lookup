import React from 'react'
import './IPDetails.scss'
import LocationMap from './LocationMap'

function IPDetails({ data }) {
  return (
    <div id='ip-details' className='container'>
      <div>
        <h2>IP Details</h2>
        <div className='detail-group'>
          <label htmlFor='ip'>IP Address</label>
          <p id='ip'>{data.ip}</p>
        </div>
        <div className='detail-group'>
          <label htmlFor='hostname'>Hostname</label>
          <p id='hostname'>{data.hostname || '-'}</p>
        </div>
        <div className='detail-group'>
          <label htmlFor='city'>City</label>
          <p id='city'>{data.city || '-'}</p>
        </div>
        <div className='detail-group'>
          <label htmlFor='region'>Region</label>
          <p id='region'>{data.region || '-'}</p>
        </div>
        <div className='detail-group'>
          <label htmlFor='country'>Country</label>
          <p id='country'>{data.country || '-'}</p>
        </div>
        <div className='detail-group'>
          <label htmlFor='Location'>Location</label>
          <p id='Location'>{data.loc || '-'}</p>
        </div>
        <div className='detail-group'>
          <label htmlFor='org'>Organization</label>
          <p id='org'>{data.org || '-'}</p>
        </div>
        <div className='detail-group'>
          <label htmlFor='postal'>Postal</label>
          <p id='postal'>{data.postal || '-'}</p>
        </div>
        <div className='detail-group'>
          <label htmlFor='timezone'>Timezone</label>
          <p id='timezone'>{data.timezone || '-'}</p>
        </div>
      </div>

      <LocationMap location={data.loc} />
    </div>
  )
}

export default IPDetails
