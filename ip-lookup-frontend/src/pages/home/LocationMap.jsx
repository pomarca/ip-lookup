import React, { useEffect, useRef } from 'react'
import 'ol/ol.css'
import { Map, View } from 'ol'
import TileLayer from 'ol/layer/Tile'
import VectorLayer from 'ol/layer/Vector'
import OSM from 'ol/source/OSM'
import VectorSource from 'ol/source/Vector'
import Feature from 'ol/Feature'
import Point from 'ol/geom/Point'
import { Icon, Style } from 'ol/style'
import { fromLonLat } from 'ol/proj'

const LocationMap = ({ location }) => {
  const mapRef = useRef()

  useEffect(() => {
    if (!location) return
    const [lat, lon] = location.split(',').map(Number)
    const coords = fromLonLat([lon, lat])

    // Marker feature
    const marker = new Feature({
      geometry: new Point(coords),
    })

    marker.setStyle(
      new Style({
        image: new Icon({
          src: 'https://cdn-icons-png.flaticon.com/512/684/684908.png',
          scale: 0.05,
        }),
      })
    )

    // Vector layer for the marker
    const vectorLayer = new VectorLayer({
      source: new VectorSource({
        features: [marker],
      }),
    })

    // Create map
    const map = new Map({
      target: mapRef.current,
      layers: [
        new TileLayer({
          source: new OSM(),
        }),
        vectorLayer,
      ],
      view: new View({
        center: coords,
        zoom: 5,
      }),
    })

    return () => map.setTarget(null)
  }, [location])

  return <div ref={mapRef} style={{ width: '100%', height: '400px' }} />
}

export default LocationMap
