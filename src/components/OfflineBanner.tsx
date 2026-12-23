import { useState } from 'react'
import { WifiOff, X } from 'lucide-react'
import { useOnlineStatus } from '@/hooks/useOnlineStatus'
import { Button } from '@/components/ui/button'

function OfflineBanner() {
  const online = useOnlineStatus()
  const [dismissed, setDismissed] = useState(false)

  if (online || dismissed) return null

  return (
    <div
      role="status"
      className="fixed top-0 inset-x-0 z-[2000] flex items-center justify-center gap-2 bg-amber-500/95 text-amber-950 px-3 py-2 text-sm shadow-md"
    >
      <WifiOff className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="flex-1 text-center">
        Çevrimdışısınız — önbelleğe alınmış veriler gösteriliyor.
      </span>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="h-7 w-7 text-amber-950 hover:bg-amber-600/30"
        onClick={() => setDismissed(true)}
        aria-label="Bildirimi kapat"
      >
        <X className="h-4 w-4" />
      </Button>
    </div>
  )
}

export default OfflineBanner
