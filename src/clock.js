import { read, useKept, write } from './store.js'

/* One demo clock for every role. It starts on Friday 19 February 2027 at 8:20 am, and each action moves it on a minute.
   "Start the demo over" puts it back. */
const START = 8 * 60 + 20, LAST = 23 * 60 + 59
export const clockText = (t) => { const h = Math.floor(t / 60); return `${h % 12 || 12}:${String(t % 60).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}` }
/** '1:15 pm' as minutes since midnight. */
export const minutes = (text) => { const [, h, m, p] = text.match(/(\d+):(\d+) (am|pm)/); return ((h % 12) + (p === 'pm' ? 12 : 0)) * 60 + +m }
export const useClock = () => useKept('clock', START)[0]
/** Call once for each action, never while rendering. Gives the time it happened. */
export const stamp = () => { const t = read('clock', START); write('clock', Math.min(t + 1, LAST)); return clockText(t) }
