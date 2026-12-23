import { periodColors } from '@/lib/periodColors'

interface PeriodLegendProps {
  variant?: 'compact' | 'full'
}

function PeriodLegend({ variant = 'full' }: PeriodLegendProps) {
  if (variant === 'compact') {
    return (
      <div className="pt-2 border-t border-border">
        <h4 className="text-xs font-semibold mb-2 text-muted-foreground">Dönem renkleri</h4>
        <div className="flex flex-wrap gap-1.5 text-[10px] leading-tight">
          {Object.entries(periodColors).map(([period, color]) => (
            <div
              key={period}
              className="flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-muted/70"
            >
              <div
                className="w-2 h-2 rounded-full border border-white/80 shrink-0"
                style={{ backgroundColor: color }}
              />
              <span className="truncate max-w-[88px]">{period}</span>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="p-3 min-w-[180px]">
      <h4 className="text-sm font-semibold mb-2">Dönemler</h4>
      <div className="space-y-1.5 text-xs">
        {Object.entries(periodColors).map(([period, color]) => (
          <div key={period} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full border-2 border-white shrink-0 shadow-sm"
              style={{ backgroundColor: color }}
            />
            <span className="truncate">{period}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default PeriodLegend
