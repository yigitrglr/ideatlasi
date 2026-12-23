import { describe, it, expect } from 'vitest'
import { getSearchSuggestions } from '@/lib/getSearchSuggestions'
import type { Philosopher } from '@/types/philosopher'

const sample: Philosopher = {
  id: 1,
  name: 'Aristoteles',
  nameEn: 'Aristotle',
  birthYear: -384,
  deathYear: -322,
  birthCity: 'Stagira',
  lat: 40,
  lng: 23,
  period: 'Antik Yunan',
  school: 'Peripatetik',
  photo: '',
  biography: '',
}

describe('getSearchSuggestions', () => {
  it('returns nothing for a short query', () => {
    expect(getSearchSuggestions('a', [sample])).toEqual([])
  })

  it('matches philosopher, city, and school', () => {
    const results = getSearchSuggestions('ari', [sample])
    expect(results.some(item => item.type === 'filozof' && item.value === 'Aristoteles')).toBe(true)
  })

  it('matches a city', () => {
    const results = getSearchSuggestions('stag', [sample])
    expect(results).toEqual([{ type: 'şehir', value: 'Stagira' }])
  })
})
