import { useEffect } from 'react'
import { useMap } from 'react-leaflet'
import type { Philosopher } from '@/types/philosopher'

interface MapControllerProps {
  philosopher: Philosopher | null
}

function MapController({ philosopher }: MapControllerProps) {
  const map = useMap()

  useEffect(() => {
    if (!philosopher) return
    map.flyTo([philosopher.lat, philosopher.lng], 8, { duration: 1.2 })
  }, [map, philosopher])

  return null
}

export default MapController
