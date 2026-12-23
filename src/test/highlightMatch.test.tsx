import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { highlightMatch } from '@/lib/highlightMatch'

describe('highlightMatch', () => {
  it('wraps the matching substring in a mark', () => {
    render(<p>{highlightMatch('Aristoteles', 'Aris')}</p>)
    expect(screen.getByText('Aris').tagName).toBe('MARK')
  })

  it('returns the original text when there is no match', () => {
    render(<p>{highlightMatch('Platon', 'xyz')}</p>)
    expect(screen.getByText('Platon')).toBeInTheDocument()
    expect(document.querySelector('mark')).toBeNull()
  })
})
