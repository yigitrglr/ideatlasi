import { useMemo } from 'react'
import { usePhilosophers } from '@/context/PhilosopherContext'
import { Button } from '@/components/ui/button'
import { highlightMatch } from '@/lib/highlightMatch'
import { getSearchSuggestions, displaySuggestionToSearchSuggestion } from '@/lib/getSearchSuggestions'
import type { SearchSuggestion } from '@/types/philosopher'

interface SearchSuggestionsProps {
  searchQuery: string
  onSelect: (suggestion: SearchSuggestion) => void
  activeIndex?: number
  onActiveIndexChange?: (index: number) => void
  listboxId?: string
}

function SearchSuggestions({
  searchQuery,
  onSelect,
  activeIndex = -1,
  onActiveIndexChange,
  listboxId = 'search-suggestions',
}: SearchSuggestionsProps) {
  const { philosophers } = usePhilosophers()

  const suggestions = useMemo(
    () => getSearchSuggestions(searchQuery, philosophers),
    [searchQuery, philosophers],
  )

  if (suggestions.length === 0) return null

  return (
    <ul
      id={listboxId}
      role="listbox"
      aria-label="Arama önerileri"
      className="absolute top-full left-0 right-0 mt-1 bg-background border border-border rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto animate-smooth-slide-in list-none p-0 m-0"
    >
      {suggestions.map((suggestion, index) => (
        <li
          key={`suggestion-${suggestion.type}-${index}-${suggestion.value}${'philosopher' in suggestion ? `-${suggestion.philosopher.id}` : ''}`}
          role="option"
          aria-selected={activeIndex === index}
        >
          <Button
            variant="ghost"
            className={`w-full justify-start text-left h-auto py-2 px-3 transition-all duration-200 hover:bg-accent/50 animate-smooth-fade-in ${
              activeIndex === index ? 'bg-accent/60' : ''
            }`}
            style={{ animationDelay: `${index * 0.03}s` }}
            onMouseEnter={() => onActiveIndexChange?.(index)}
            onClick={() => onSelect(displaySuggestionToSearchSuggestion(suggestion))}
          >
            <div className="flex flex-col items-start">
              <span className="font-medium">{highlightMatch(suggestion.value, searchQuery)}</span>
              <span className="text-xs text-muted-foreground capitalize">{suggestion.type}</span>
            </div>
          </Button>
        </li>
      ))}
    </ul>
  )
}

export default SearchSuggestions
