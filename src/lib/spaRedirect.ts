/** GitHub Pages SPA redirect — restores path from 404.html query. */
export function restoreSpaPath() {
  if (typeof globalThis.location === 'undefined') return

  const { search, pathname, hash } = globalThis.location
  if (!search.startsWith('?/')) return

  const decoded = search
    .slice(2)
    .replace(/~and~/g, '&')
    .replace(/~question~/g, '?')

  const [pathPart, ...queryParts] = decoded.split('&')
  const restoredSearch = queryParts.length > 0 ? `?${queryParts.join('&')}` : ''

  globalThis.history.replaceState(null, '', `${pathname}${pathPart}${restoredSearch}${hash}`)
}
