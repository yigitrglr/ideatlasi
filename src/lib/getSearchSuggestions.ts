import type { Philosopher, SearchSuggestion } from '@/types/philosopher'

export type DisplaySuggestion =
  | { type: 'filozof'; value: string; philosopher: Philosopher }
  | { type: 'şehir'; value: string }
  | { type: 'okul'; value: string }

export function getSearchSuggestions(
  searchQuery: string,
  philosophers: Philosopher[],
): DisplaySuggestion[] {
  if (!searchQuery || searchQuery.length < 2) return []

  const lowerQuery = searchQuery.toLowerCase()
  const matches: DisplaySuggestion[] = []
  const cities = [...new Set(philosophers.map(p => p.birthCity))].filter(Boolean)
  const schools = [...new Set(philosophers.map(p => p.school))].filter(Boolean)

  philosophers.forEach(philosopher => {
    const name = (philosopher.name ?? '').toLowerCase()
    const nameEn = (philosopher.nameEn ?? '').toLowerCase()
    if (name.includes(lowerQuery) || nameEn.includes(lowerQuery)) {
      matches.push({ type: 'filozof', value: philosopher.name, philosopher })
    }
  })

  cities.forEach(city => {
    if (city.toLowerCase().includes(lowerQuery)) {
      matches.push({ type: 'şehir', value: city })
    }
  })

  schools.forEach(school => {
    if (school.toLowerCase().includes(lowerQuery)) {
      matches.push({ type: 'okul', value: school })
    }
  })

  return matches.slice(0, 5)
}

export function displaySuggestionToSearchSuggestion(suggestion: DisplaySuggestion): SearchSuggestion {
  if ('philosopher' in suggestion) return suggestion.philosopher
  if (suggestion.type === 'şehir') return { type: 'city', value: suggestion.value }
  return { type: 'school', value: suggestion.value }
}

export function findPhilosopherByName(
  philosophers: Philosopher[],
  name: string,
): Philosopher | undefined {
  const needle = name.trim().toLowerCase()
  return philosophers.find(p =>
    p.name.toLowerCase() === needle
    || p.nameEn.toLowerCase() === needle
    || p.name.toLowerCase().includes(needle)
    || needle.includes(p.name.toLowerCase()),
  )
}

export function similarPhilosophers(
  philosopher: Philosopher,
  philosophers: Philosopher[],
  limit = 3,
): Philosopher[] {
  return philosophers
    .filter(p => p.id !== philosopher.id && (p.school === philosopher.school || p.period === philosopher.period))
    .sort((a, b) => {
      const score = (p: Philosopher) =>
        (p.school === philosopher.school ? 2 : 0) + (p.period === philosopher.period ? 1 : 0)
      return score(b) - score(a)
    })
    .slice(0, limit)
}
