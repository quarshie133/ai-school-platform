import { useCallback, useSyncExternalStore } from 'react'

// Shared by every role and by both views, for as long as the browser tab is open.
// So a message sent as the parent is waiting when you switch to the teacher.
const cache = new Map()
export const read = (key, start) => {
  let raw = null
  try { raw = sessionStorage.getItem('ais-' + key) } catch { /* private window */ }
  if (raw === null) { const c = cache.get(key); return c && c.raw === undefined ? c.value : start }
  if (cache.get(key)?.raw !== raw) cache.set(key, { raw, value: JSON.parse(raw) })
  return cache.get(key).value
}
export const write = (key, value) => {
  try { sessionStorage.setItem('ais-' + key, JSON.stringify(value)) } catch { cache.set(key, { value }) }
  dispatchEvent(new Event('ais-kept'))
}
const listen = (f) => {
  addEventListener('ais-kept', f); addEventListener('storage', f)
  return () => { removeEventListener('ais-kept', f); removeEventListener('storage', f) }
}
/** Like useState, but kept between pages, roles and views. `start` must be a constant. */
export function useKept(key, start) {
  const value = useSyncExternalStore(listen, () => read(key, start))
  const set = useCallback((next) => write(key, typeof next === 'function' ? next(read(key, start)) : next), [key, start])
  return [value, set]
}
/** Back to the sample data, for every role. */
export const startOver = () => {
  cache.clear()
  try { Object.keys(sessionStorage).filter((k) => k.startsWith('ais-') && k !== 'ais-view').forEach((k) => sessionStorage.removeItem(k)) } catch { /* private window */ }
  dispatchEvent(new Event('ais-kept'))
}
