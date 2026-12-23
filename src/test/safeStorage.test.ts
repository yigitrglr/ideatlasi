import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { safeGetItem, safeSetItem } from '@/lib/safeStorage'

function installStorage() {
  const store = new Map<string, string>()
  const storage = {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value)
    },
    clear: () => store.clear(),
  }
  vi.stubGlobal('localStorage', storage)
  return storage
}

describe('safeStorage', () => {
  beforeEach(() => {
    installStorage()
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('reads and writes values', () => {
    expect(safeSetItem('favorites', '[]')).toBe(true)
    expect(safeGetItem('favorites')).toBe('[]')
  })

  it('returns null when storage throws', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => {
        throw new Error('blocked')
      },
      setItem: () => {
        throw new Error('blocked')
      },
    })
    expect(safeGetItem('favorites')).toBeNull()
    expect(safeSetItem('favorites', '[]')).toBe(false)
  })
})
