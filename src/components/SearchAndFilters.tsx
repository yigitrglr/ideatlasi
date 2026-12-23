import { useMemo, useState, useEffect, useRef, useCallback } from 'react'
import { Search, X, History, Filter, Star, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { usePhilosophers } from '@/context/PhilosopherContext'
import { Sheet } from '@/components/ui/sheet'
import SearchSuggestions from '@/components/SearchSuggestions'
import PeriodLegend from '@/components/PeriodLegend'
import { useOutsideClick } from '@/hooks/useOutsideClick'
import { getSearchSuggestions, displaySuggestionToSearchSuggestion } from '@/lib/getSearchSuggestions'
import type { FilterValue, Philosopher, SearchSuggestion } from '@/types/philosopher'

interface SearchAndFiltersProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

function isPhilosopher(suggestion: SearchSuggestion): suggestion is Philosopher {
  return 'id' in suggestion && typeof (suggestion as Philosopher).id === 'number'
}

const SUGGESTIONS_LIST_ID = 'search-suggestions-list'

function SearchAndFilters({ open, onOpenChange }: SearchAndFiltersProps) {
  const canUseWindow = typeof globalThis.window !== 'undefined'
  const [isMobile, setIsMobile] = useState(
    canUseWindow ? globalThis.window.innerWidth <= 640 : true,
  )
  const searchContainerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!canUseWindow) return
    const media = globalThis.window.matchMedia('(max-width: 640px)')
    const handleChange = (e: MediaQueryListEvent) => setIsMobile(e.matches)
    setIsMobile(media.matches)
    media.addEventListener('change', handleChange)
    return () => media.removeEventListener('change', handleChange)
  }, [canUseWindow])

  const {
    philosophers,
    searchQuery,
    setSearchQuery,
    filters,
    setFilters,
    timeRange,
    setTimeRange,
    periods,
    schools,
    cities,
    minYear,
    maxYear,
    filteredPhilosophers,
    searchHistory,
    addToSearchHistory,
    clearSearchHistory,
    setSelectedPhilosopher,
    addToRecentlyViewed,
    favorites,
    recentlyViewed,
  } = usePhilosophers()

  const [showSuggestions, setShowSuggestions] = useState(false)
  const [showHistory, setShowHistory] = useState(false)
  const [debouncedQuery, setDebouncedQuery] = useState(searchQuery)
  const [activeSuggestionIndex, setActiveSuggestionIndex] = useState(-1)

  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(searchQuery), 130)
    return () => clearTimeout(t)
  }, [searchQuery])

  useEffect(() => {
    setActiveSuggestionIndex(-1)
  }, [debouncedQuery])

  const suggestions = useMemo(
    () => getSearchSuggestions(debouncedQuery, philosophers),
    [debouncedQuery, philosophers],
  )

  const closeDropdowns = useCallback(() => {
    setShowSuggestions(false)
    setShowHistory(false)
    setActiveSuggestionIndex(-1)
  }, [])

  useOutsideClick(searchContainerRef, closeDropdowns, showSuggestions || showHistory)

  const controlIds = useMemo(() => ({
    period: 'filter-period',
    school: 'filter-school',
    city: 'filter-city',
    search: 'philosopher-search',
  }), [])

  const handleSearchSubmit = (query: string) => {
    if (query && query.trim() !== '') {
      addToSearchHistory(query.trim())
    }
  }

  const handleSuggestionSelect = (suggestion: SearchSuggestion) => {
    if (isPhilosopher(suggestion)) {
      handleSearchSubmit(searchQuery)
      setSelectedPhilosopher(suggestion)
      addToRecentlyViewed(suggestion)
      closeDropdowns()
      onOpenChange(false)
    } else if (suggestion.type === 'city') {
      handleSearchSubmit(searchQuery)
      setFilters({ ...filters, city: suggestion.value })
      setSearchQuery('')
      closeDropdowns()
    } else if (suggestion.type === 'school') {
      handleSearchSubmit(searchQuery)
      setFilters({ ...filters, school: suggestion.value })
      setSearchQuery('')
      closeDropdowns()
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown' && showSuggestions && suggestions.length > 0) {
      e.preventDefault()
      setActiveSuggestionIndex(prev => (prev < suggestions.length - 1 ? prev + 1 : 0))
      return
    }
    if (e.key === 'ArrowUp' && showSuggestions && suggestions.length > 0) {
      e.preventDefault()
      setActiveSuggestionIndex(prev => (prev > 0 ? prev - 1 : suggestions.length - 1))
      return
    }
    if (e.key === 'Enter') {
      if (activeSuggestionIndex >= 0 && suggestions[activeSuggestionIndex]) {
        e.preventDefault()
        handleSuggestionSelect(
          displaySuggestionToSearchSuggestion(suggestions[activeSuggestionIndex]),
        )
        return
      }
      if (searchQuery.trim() !== '') {
        handleSearchSubmit(searchQuery)
        closeDropdowns()
      }
    }
    if (e.key === 'Escape') {
      closeDropdowns()
    }
  }

  const resetFilters = () => {
    setSearchQuery('')
    setFilters({ period: 'all', school: 'all', city: 'all' })
    setTimeRange({ start: minYear, end: maxYear })
  }

  const openPhilosopher = (philosopher: Philosopher) => {
    setSelectedPhilosopher(philosopher)
    addToRecentlyViewed(philosopher)
    onOpenChange(false)
  }

  return (
    <Sheet
      open={open}
      onOpenChange={onOpenChange}
      side={isMobile ? 'bottom' : 'left'}
      title="Ara & Filtrele"
    >
      <div className="space-y-5 pt-2">
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold flex items-center gap-2">
              <Search className="h-4 w-4 text-muted-foreground" />
              Arama
            </h3>
            <span className="text-xs text-muted-foreground">
              {filteredPhilosophers.length} filozof
              {searchQuery.trim() ? <> · &quot;{searchQuery.trim()}&quot;</> : null}
            </span>
          </div>

          <div className="relative mt-2" ref={searchContainerRef}>
            <label htmlFor={controlIds.search} className="sr-only">
              Filozof, eser, fikir veya şehir ara
            </label>
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground z-10" aria-hidden="true" />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('')
                  setShowHistory(true)
                  setShowSuggestions(false)
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground hover:text-foreground z-10 transition-all duration-200 hover:scale-110 hover:rotate-90"
                aria-label="Aramayı temizle"
              >
                <X className="h-4 w-4" />
              </button>
            )}
            <Input
              id={controlIds.search}
              role="combobox"
              aria-expanded={showSuggestions || showHistory}
              aria-controls={showSuggestions ? SUGGESTIONS_LIST_ID : undefined}
              aria-autocomplete="list"
              aria-label="Filozof, eser, fikir veya şehir ara"
              placeholder="Filozof, eser, fikir veya şehir ara..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value)
                setShowSuggestions(true)
                setShowHistory(false)
              }}
              onKeyDown={handleKeyDown}
              onFocus={() => {
                if (searchQuery === '') {
                  setShowHistory(true)
                } else {
                  setShowSuggestions(true)
                }
              }}
              className={`group transition-all duration-200 focus:scale-[1.01] ${
                searchQuery ? 'pl-10 pr-10' : 'pl-10'
              }`}
            />

            {showSuggestions && searchQuery && (
              <SearchSuggestions
                searchQuery={debouncedQuery}
                onSelect={handleSuggestionSelect}
                activeIndex={activeSuggestionIndex}
                onActiveIndexChange={setActiveSuggestionIndex}
                listboxId={SUGGESTIONS_LIST_ID}
              />
            )}

            {showHistory && searchQuery === '' && searchHistory.length > 0 && (
              <div
                role="listbox"
                aria-label="Arama geçmişi"
                className="absolute top-full left-0 right-0 mt-1 bg-background border border-border rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto"
              >
                <div className="p-2 border-b flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <History className="h-4 w-4" />
                    <span>Arama Geçmişi</span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      clearSearchHistory()
                    }}
                    className="text-muted-foreground hover:text-foreground p-1"
                    aria-label="Arama geçmişini temizle"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
                {searchHistory.map((historyItem) => (
                  <button
                    type="button"
                    key={historyItem}
                    className="w-full text-left px-3 py-2 text-sm hover:bg-muted flex items-center gap-2"
                    onClick={() => {
                      setSearchQuery(historyItem)
                      handleSearchSubmit(historyItem)
                      setShowHistory(false)
                      setShowSuggestions(true)
                    }}
                  >
                    <Search className="h-3 w-3 text-muted-foreground" />
                    <span>{historyItem}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {favorites.length > 0 && (
            <div className="mt-4 animate-smooth-fade-in">
              <div className="flex items-center gap-2 mb-2">
                <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                <h4 className="text-sm font-medium">Favoriler</h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {favorites.map((philosopher) => (
                  <Button
                    key={philosopher.id}
                    type="button"
                    variant="outline"
                    size="sm"
                    className="text-xs"
                    onClick={() => openPhilosopher(philosopher)}
                  >
                    {philosopher.name}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {recentlyViewed.length > 0 && (
            <div className="mt-4 animate-smooth-fade-in">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <h4 className="text-sm font-medium">Son Görüntülenenler</h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {recentlyViewed.map((philosopher) => (
                  <Button
                    key={philosopher.id}
                    type="button"
                    variant="outline"
                    size="sm"
                    className="text-xs"
                    onClick={() => openPhilosopher(philosopher)}
                  >
                    {philosopher.name}
                  </Button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <span>Filtreler</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-medium block" htmlFor={controlIds.period}>Dönem</label>
              <Select
                id={controlIds.period}
                value={filters.period}
                onChange={(e) => setFilters({ ...filters, period: e.target.value as FilterValue })}
              >
                <option value="all">Tümü</option>
                {periods.map((period) => (
                  <option key={period} value={period}>
                    {period}
                  </option>
                ))}
              </Select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium block" htmlFor={controlIds.school}>Okul/Akım</label>
              <Select
                id={controlIds.school}
                value={filters.school}
                onChange={(e) => setFilters({ ...filters, school: e.target.value as FilterValue })}
              >
                <option value="all">Tümü</option>
                {schools.map((school) => (
                  <option key={school} value={school}>
                    {school}
                  </option>
                ))}
              </Select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium block" htmlFor={controlIds.city}>Şehir</label>
              <Select
                id={controlIds.city}
                value={filters.city}
                onChange={(e) => setFilters({ ...filters, city: e.target.value as FilterValue })}
              >
                <option value="all">Tümü</option>
                {cities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-medium">
              Zaman Aralığı:{' '}
              {Math.abs(timeRange.start)} {timeRange.start < 0 ? 'MÖ' : 'MS'} -{' '}
              {Math.abs(timeRange.end)} {timeRange.end < 0 ? 'MÖ' : 'MS'}
            </p>

            <div className="space-y-4">
              <div>
                <label className="text-[11px] text-muted-foreground mb-1 block" htmlFor="time-start">
                  Başlangıç: {Math.abs(timeRange.start)}{' '}
                  {timeRange.start < 0 ? 'MÖ' : 'MS'}
                </label>
                <Slider
                  id="time-start"
                  min={minYear}
                  max={Math.min(timeRange.end, maxYear)}
                  value={timeRange.start}
                  aria-valuetext={`${Math.abs(timeRange.start)} ${timeRange.start < 0 ? 'MÖ' : 'MS'}`}
                  onChange={(value) => {
                    const newStart = Math.min(value, timeRange.end)
                    setTimeRange({ ...timeRange, start: newStart })
                  }}
                />
              </div>
              <div>
                <label className="text-[11px] text-muted-foreground mb-1 block" htmlFor="time-end">
                  Bitiş: {Math.abs(timeRange.end)} {timeRange.end < 0 ? 'MÖ' : 'MS'}
                </label>
                <Slider
                  id="time-end"
                  min={Math.max(timeRange.start, minYear)}
                  max={maxYear}
                  value={timeRange.end}
                  aria-valuetext={`${Math.abs(timeRange.end)} ${timeRange.end < 0 ? 'MÖ' : 'MS'}`}
                  onChange={(value) => {
                    const newEnd = Math.max(value, timeRange.start)
                    setTimeRange({ ...timeRange, end: newEnd })
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          className="w-full h-11 text-sm font-medium"
          onClick={resetFilters}
        >
          <X className="mr-2 h-4 w-4" />
          Filtreleri Sıfırla
        </Button>

        {isMobile && <PeriodLegend variant="compact" />}
      </div>
    </Sheet>
  )
}

export default SearchAndFilters
