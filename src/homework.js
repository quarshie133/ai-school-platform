import raw from './data.json'
import { stamp } from './clock.js'
import { useKept } from './store.js'

const NONE = []
export const dueDay = (d) => d.replace(' 2027', '')
const iso = (d) => new Date(d.slice(4) + ' 00:00 GMT').toISOString().slice(0, 10)
export const dueText = (d) => new Date(d).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).replace(',', '')

// What Ms. Owusu has already set, from docs/sample-data.md.
const SET = raw.setHomework.map(([cls, subject, title, due, done], i) => ({ id: 'H' + (i + 1), cls, subject, title, due: iso(due), done, text: '', file: '' }))

/** Homework Ms. Owusu sets. The parents of that class see it. `time` marks what was set in this demo. */
export function useSetWork() {
  const [work, setWork] = useKept('setwork', SET)
  return {
    work,
    add: (x) => { const time = stamp(); setWork((l) => [{ ...x, id: 'N' + (Math.max(0, ...l.map((w) => +w.id.slice(1))) + 1), done: 0, time }, ...l]) },
    edit: (id, x) => { stamp(); setWork((l) => l.map((w) => w.id === id ? { ...w, ...x, done: w.cls === x.cls ? w.done : 0 } : w)) },
    remove: (id) => { stamp(); setWork((l) => l.filter((w) => w.id !== id)) },
  }
}

const row = ([subject, task, due, status]) => ({ id: task, subject, task, due, fixed: status === 'Handed in' })
/** Kofi ticks his own homework, and his mother sees it. Ama's comes from her teachers. */
export function useHomework(child) {
  const [ticked, setTicked] = useKept('homework', NONE)
  const { work } = useSetWork()
  const show = (w, fixed) => ({ id: w.id, subject: w.subject, task: w.title, due: dueText(w.due), text: w.text, file: w.file, fixed })
  const rows = child === 'Kofi' ? raw.homework.map(row) : [
    ...work.filter((w) => w.time && w.cls === '4th Grade').map((w) => show(w, false)),
    ...raw.amaHomework.map(row).flatMap((r) => {
      const seed = SET.find((w) => w.title === r.task)
      if (!seed) return [r] // set by another teacher
      const w = work.find((x) => x.id === seed.id && x.cls === '4th Grade')
      return w ? [show(w, r.fixed)] : []
    }),
  ]
  const list = rows.map((x) => ({ ...x, done: x.fixed || (child === 'Kofi' && ticked.includes(x.task)) }))
  return { list, left: list.filter((x) => !x.done).length, toggle: (task) => { stamp(); setTicked((t) => t.includes(task) ? t.filter((x) => x !== task) : [...t, task]) } }
}
