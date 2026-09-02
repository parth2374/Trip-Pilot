'use client'

import React, { useEffect, useRef } from 'react'
import type L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { useTripDetail } from '@/app/provider'

interface MapMarker {
  id: string | number
  lat: number
  lon: number
  name: string
  description?: string
  image?: string
  day?: number
}

const GlobalMap: React.FC = () => {
  // @ts-ignore
  const { tripDetailInfo, setTripDetailInfo } = useTripDetail();
  
  const mapContainerRef = useRef<HTMLDivElement>(null)
  // @ts-ignore
  const mapRef = useRef<L.Map | null>(null)
  // @ts-ignore
  const markersRef = useRef<Map<string | number, L.Marker>>(new Map())

  // Extract markers from tripDetailInfo
  const extractMarkers = (): MapMarker[] => {
    const markers: MapMarker[] = []
    
    if (!tripDetailInfo?.itinerary) return markers

    tripDetailInfo.itinerary.forEach((day: any, dayIndex: number) => {
      if (!day.activities) return

      day.activities.forEach((activity: any, activityIndex: number) => {
        // Validate coordinates
        if (
          activity?.geo_coordinates?.latitude &&
          activity?.geo_coordinates?.longitude
        ) {
          markers.push({
            id: `${dayIndex}-${activityIndex}`,
            lat: activity.geo_coordinates.latitude,
            lon: activity.geo_coordinates.longitude,
            name: activity.place_name || 'Unnamed Place',
            description: activity.place_description || '',
            image: activity.place_image_url || undefined,
            day: dayIndex + 1
          })
        }
      })
    })

    return markers
  }

  // Initialize map
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return

    // Dynamic import for Leaflet
    (async () => {
      const L = (await import('leaflet')).default

      // Fix leaflet icon issue
      delete (L.Icon.Default.prototype as any)._getIconUrl
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
        iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
      })

      // Create map with default center (world view)
      const map = L.map(mapContainerRef.current!).setView([20, 0], 2)

      // Add OpenStreetMap tiles
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(map)

      mapRef.current = map
    })()

    return () => {
      if (mapRef.current) {
        mapRef.current.remove()
        mapRef.current = null
      }
    }
  }, [])

  // Update markers when tripDetailInfo changes
  useEffect(() => {
    if (!mapRef.current) return

    // Clear existing markers
    markersRef.current.forEach(marker => marker.remove())
    markersRef.current.clear()

    const markers = extractMarkers()

    if (markers.length === 0) return

    // Dynamic import for adding markers
    (async () => {
      const L = (await import('leaflet')).default

      markers.forEach((markerData, index) => {
        // Color variations for different days
        const colors = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899']
        const color = colors[((markerData.day || 1) - 1) % colors.length]

        const customIcon = L.divIcon({
          html: `
            <div style="
              background: linear-gradient(135deg, ${color} 0%, ${color}dd 100%);
              border-radius: 50%;
              width: 40px;
              height: 40px;
              display: flex;
              align-items: center;
              justify-content: center;
              border: 3px solid white;
              box-shadow: 0 2px 8px rgba(0,0,0,0.3);
              font-weight: bold;
              color: white;
              font-size: 16px;
              cursor: pointer;
            ">
              ${markerData.day || '📍'}
            </div>
          `,
          iconSize: [40, 40],
          className: 'custom-marker'
        })

        const marker = L.marker([markerData.lat, markerData.lon], {
          icon: customIcon,
          title: markerData.name
        }).addTo(mapRef.current!)

        // Create popup content
        const popupContent = `
          <div style="max-width: 240px; font-family: system-ui;">
            ${markerData.day ? `<span style="display: inline-block; background: ${color}; color: white; padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: bold; margin-bottom: 8px;">Day ${markerData.day}</span>` : ''}
            <h3 style="margin: 8px 0; font-weight: bold; color: #1f2937; font-size: 16px;">${markerData.name}</h3>
            ${markerData.description ? `<p style="margin: 0 0 8px 0; color: #6b7280; font-size: 13px; line-height: 1.4;">${markerData.description}</p>` : ''}
            ${markerData.image ? `<img src="${markerData.image}" alt="${markerData.name}" style="width: 100%; height: 160px; object-fit: cover; border-radius: 6px; margin-bottom: 8px;" onError="this.style.display='none'">` : ''}
            <p style="margin: 0; color: #9ca3af; font-size: 11px;">Coordinates: ${markerData.lat.toFixed(4)}, ${markerData.lon.toFixed(4)}</p>
          </div>
        `

        marker.bindPopup(popupContent, {
          maxWidth: 240,
          maxHeight: 400
        })

        markersRef.current.set(markerData.id, marker)
      })

      // Fit bounds to show all markers
      if (markers.length > 1 && mapRef.current) {
        const bounds = L.latLngBounds(
          // @ts-ignore
          markers.map(m => [m.lat, m.lon] as L.LatLngExpression)
        )
        mapRef.current.fitBounds(bounds, { padding: [50, 50] })
      } else if (markers.length === 1 && mapRef.current) {
        // Single marker - zoom to it
        mapRef.current.setView([markers[0].lat, markers[0].lon], 12)
      }
    })()
  }, [tripDetailInfo])

  return (
    <div
      ref={mapContainerRef}
      style={{
        width: '100%',
        height: '100%',
        borderRadius: '12px',
        overflow: 'hidden',
        backgroundColor: '#f3f4f6'
      }}
      className='rounded-lg shadow-lg z-10'
    />
  )
}

export default GlobalMap