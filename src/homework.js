import raw from './data.json'
import { useKept } from './store.js'

const NONE = []
const LIST = { Kofi: raw.homework, Ama: raw.amaHomework }
export const dueDay = (d) => d.replace(' 2027', '')
/** Kofi ticks his own homework, and his mother sees it. */
export function useHomework(child) {
  const [ticked, setTicked] = useKept('homework', NONE)
  const list = LIST[child].map(([subject, task, due, status]) => ({ subject, task, due, status, fixed: status === 'Handed in', done: status === 'Handed in' || ticked.includes(task) }))
  return { list, left: list.filter((x) => !x.done).length, toggle: (task) => setTicked((t) => t.includes(task) ? t.filter((x) => x !== task) : [...t, task]) }
}
