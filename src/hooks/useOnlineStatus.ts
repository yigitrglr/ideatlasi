import { useEffect, useState } from 'react'

export function useOnlineStatus() {
  const [online, setOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true,
  )

  useEffect(() => {
    const onOnline = () => setOnline(true)
    const onOffline = () => setOnline(false)

    globalThis.addEventListener('online', onOnline)
    globalThis.addEventListener('offline', onOffline)

    return () => {
      globalThis.removeEventListener('online', onOnline)
      globalThis.removeEventListener('offline', onOffline)
    }
  }, [])

  return online
}
