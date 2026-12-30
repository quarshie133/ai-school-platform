import raw from './data.json'
import { stamp } from './clock.js'
import { useKept } from './store.js'

const NONE = []
const SEEN = {}
const PAIRS = {
  parent: { me: 'Mrs. Akosua Frimpong', threads: [['Ama Frimpong', 'Ms. Abena Serwaa Owusu', '4th Grade'], ['Kofi Frimpong', 'Mr. Selorm Agbeko', '8th Grade']] },
  teacher: { me: 'Ms. Abena Serwaa Owusu', threads: [['Ama Frimpong', 'Mrs. Akosua Frimpong', 'Ama’s mother'], ['Kwabena Amoah', 'Mrs. Esi Amoah', 'Kwabena’s mother']] },
}
/** Conversations for one role. Both sides read the same list. */
export function useMessages(role) {
  const [sent, setSent] = useKept('sent', NONE)
  const [seen, setSeen] = useKept('seen', SEEN)
  const pair = PAIRS[role]
  if (!pair) return { threads: [], unread: 0 }
  const all = [...raw.messages, ...sent]
  const threads = pair.threads.map(([child, who, about]) => {
    const list = all.filter((m) => m[0] === child).map(([, from, when, text]) => ({ from, when, text, mine: from === pair.me }))
    return { child, who, about, list, isNew: !list.at(-1).mine && (seen[role + child] ?? 0) < list.length }
  })
  return {
    threads, unread: threads.filter((t) => t.isNew).length,
    open: (t) => { if (t.isNew) setSeen((s) => ({ ...s, [role + t.child]: t.list.length })) },
    send: (child, text) => { const when = 'Fri 19 Feb, ' + stamp(); setSent((s) => [...s, [child, pair.me, when, text]]) },
  }
}
