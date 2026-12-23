import { describe, it, expect } from 'vitest'
import { restoreSpaPath } from '@/lib/spaRedirect'

describe('restoreSpaPath', () => {
  it('restores a GitHub Pages encoded path and query', () => {
    window.history.replaceState(null, '', '/ideatlasi/?/map&philosopher=5')
    restoreSpaPath()
    expect(window.location.pathname).toBe('/ideatlasi/map')
    expect(window.location.search).toBe('?philosopher=5')
  })

  it('leaves a normal URL unchanged', () => {
    window.history.replaceState(null, '', '/ideatlasi/map?philosopher=2')
    restoreSpaPath()
    expect(window.location.pathname).toBe('/ideatlasi/map')
    expect(window.location.search).toBe('?philosopher=2')
  })
})
