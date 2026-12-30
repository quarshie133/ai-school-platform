import { useMemo } from 'react'
import raw from './data.json'
import * as base from './data.js'
import { useKept } from './store.js'

/* The school as it is right now. It starts from docs/sample-data.md, and every payment or check-in made in the demo
   is added on top, so all roles show the same totals. Nothing leaves the browser tab. */
const NONE = [], CARDS = {}
export const FAMILY = ['Ama Frimpong', 'Kofi Frimpong']
const ARRIVED = Object.fromEntries(raw.gate)
const HOME = raw.gate.filter(([, t]) => t === '–').map(([n]) => n)
const clock = (from, add) => { const t = from + add, h = Math.floor(t / 60); return `${h % 12 || 12}:${String(t % 60).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}` }
const receipt = (n) => 'AIS-R-' + String(646 + n).padStart(4, '0')

// Everyone whose balance the sample data gives: the Students list, and the largest debtors.
const ACCOUNTS = [
  ...base.students.map((s) => ({ ...s, billed: base.feeFor(s.cls) })),
  ...base.debtors.filter(([n]) => !base.students.some((s) => s.name === n)).map(([name, cls, billed, , balance]) => ({ name, cls, billed, balance })),
]
const HOME_ROOM = Object.fromEntries([...base.register.map((r) => [r.name, '4th Grade']), ...base.students.map((s) => [s.name, s.cls])])

function derive(paid, gone) {
  const got = (f) => paid.filter(f).reduce((t, p) => t + p.amount, 0)
  const accounts = ACCOUNTS.map((a) => ({ ...a, balance: a.balance - got((p) => p.name === a.name) }))
  const cleared = accounts.filter((a, i) => ACCOUNTS[i].balance > 0 && a.balance === 0)
  const moved = (cls) => gone.filter((n) => HOME_ROOM[n] === cls).length - HOME.filter((n) => HOME_ROOM[n] === cls).length
  const classes = base.classes.map((c) => {
    const more = got((p) => p.cls === c.name), away = moved(c.name)
    return { ...c, collected: c.collected + more, owed: c.owed - more, debtors: c.debtors - cleared.filter((a) => a.cls === c.name).length, present: c.present - away, absent: c.absent + away }
  })
  const school = { name: 'Whole school', ...Object.fromEntries(['students', 'present', 'absent', 'billed', 'collected', 'owed', 'debtors'].map((k) => [k, classes.reduce((t, c) => t + c[k], 0)])) }
  const payments = [...base.payments.map(([id, time, name, cls, method, amount]) => ({ id, time, name, cls, method, amount })), ...paid]
  const last = base.days.at(-1)
  const days = [...base.days.slice(0, -1), { ...last, present: school.present, absent: school.absent }]
  return {
    classes, school, payments, accounts, days,
    weeks: [...new Set(days.map((d) => d.week))].map((week) => ({ week, days: days.filter((d) => d.week === week) })),
    methods: base.methods.map((m) => ({ ...m, amount: m.amount + got((p) => p.method === m.name) })),
    today: payments.reduce((t, p) => t + p.amount, 0),
    students: accounts.filter((a) => a.id).map((s) => ({ ...s, present: s.present + HOME.includes(s.name) - gone.includes(s.name) })),
    debtors: accounts.filter((a) => a.balance > 0 && base.debtors.some(([n]) => n === a.name)).sort((a, b) => b.balance - a.balance),
  }
}

export function useSchool() {
  const [paid, setPaid] = useKept('paid', NONE)
  const [slips, setSlips] = useKept('slips', NONE)
  const [gone, setGone] = useKept('gone', HOME)
  const [arrived] = useKept('arrived', NONE)
  const now = useMemo(() => derive(paid, gone), [paid, gone])
  const owes = (name) => now.accounts.find((a) => a.name === name)?.balance ?? 0

  /** parts: [{ name, amount }]. Money above what is owed is refused, so totals can't drift. */
  const record = (parts, method, by) => {
    const good = parts.filter((p) => p.amount > 0)
    if (!good.length || good.some((p) => p.amount > owes(p.name))) return null
    const turn = new Set(paid.map((p) => p.time)).size
    const list = good.map((p, i) => ({ id: receipt(paid.length + i), time: clock(15 * 60 + 32, turn), name: p.name, cls: HOME_ROOM[p.name] ?? now.accounts.find((a) => a.name === p.name).cls, method, amount: p.amount, by, left: owes(p.name) - p.amount }))
    setPaid((x) => [...x, ...list])
    return list
  }
  /** Family money goes to Ama's balance first, then Kofi's. */
  const share = (amount) => { const a = Math.min(amount, owes(FAMILY[0])); return [{ name: FAMILY[0], amount: a }, { name: FAMILY[1], amount: amount - a }] }
  const waiting = slips.filter((s) => s.state === 'waiting')
  const answer = (id, state, extra) => setSlips((l) => l.map((s) => s.id === id ? { ...s, state, ...extra } : s))

  return {
    ...now, paid, owes, record, share,
    familyOwes: FAMILY.reduce((t, n) => t + owes(n), 0),
    slips, waiting, pending: waiting.reduce((t, s) => t + s.amount, 0),
    sendSlip: (slip) => setSlips((l) => [...l, { ...slip, id: 'S' + (l.length + 1), state: 'waiting' }]),
    confirmSlip: (s) => { const list = record(share(s.amount), 'Bank', 'Mrs. Akosua Frimpong'); if (list) answer(s.id, 'paid', { receipts: list.map((p) => p.id) }); return list },
    returnSlip: (s) => answer(s.id, 'returned'),
    gone, isIn: (n) => !gone.includes(n),
    mark: (n) => setGone((l) => l.includes(n) ? l.filter((x) => x !== n) : [...l, n]),
    arrivedAt: (n) => gone.includes(n) ? null : arrived.findLast((a) => a.name === n)?.time ?? (ARRIVED[n] !== '–' ? ARRIVED[n] : undefined),
    arrived,
  }
}

const digits = (id) => id.split('/').pop()
/** ID cards. A replacement gets a new number, so the old one stops working. */
export function useCards() {
  const [cards, setCards] = useKept('cards', CARDS)
  const card = (s) => {
    const { n = 1, stopped = false } = cards[s.id] ?? {}, end = digits(s.id) + (n > 1 ? '-' + n : '')
    return { stopped, n, number: 'AIS-27-' + end, code: 'AIS-DEMO-' + end }
  }
  return {
    card,
    stop: (s) => setCards((c) => ({ ...c, [s.id]: { n: card(s).n, stopped: true } })),
    renew: (s) => setCards((c) => ({ ...c, [s.id]: { n: card(s).n + 1, stopped: false } })),
    /** Finds the student for a scanned or typed code, and says if that card still works. */
    read: (text) => {
      const m = text.trim().toUpperCase().match(/^(?:AIS-(?:27|DEMO)-)?(\d{4}(?:-\d+)?)$/)
      const s = m && base.students.find((x) => digits(x.id) === m[1].slice(0, 4))
      return s ? { s, good: !card(s).stopped && card(s).number.endsWith('-27-' + m[1]) } : null
    },
  }
}

export function useGate() {
  const [online, setOnline] = useKept('online', true)
  const [queue, setQueue] = useKept('queue', NONE)
  const [arrived, setArrived] = useKept('arrived', NONE)
  const [gone, setGone] = useKept('gone', HOME)
  const save = (list) => { setArrived((l) => [...l, ...list]); setGone((g) => g.filter((n) => !list.some((x) => x.name === n))) }
  return {
    online, queue, arrived,
    /** Returns the check-in, or null when the student is already in. Offline check-ins wait here. */
    checkIn: (name, byHand) => {
      if (!gone.includes(name) || queue.some((x) => x.name === name)) return null
      const late = [...arrived, ...queue].filter((x) => ARRIVED[x.name] === '–').length
      const one = { name, time: ARRIVED[name] !== '–' && ARRIVED[name] ? ARRIVED[name] : clock(8 * 60 + 20, late), byHand: !!byHand }
      if (online) save([one]); else setQueue((q) => [...q, one])
      return one
    },
    setOnline: (on) => { if (on && queue.length) { save(queue); setQueue([]) } setOnline(on) },
    /** Demo only: back to the start of the morning for the two Frimpong children. */
    replay: () => {
      setQueue((q) => q.filter((x) => !FAMILY.includes(x.name)))
      setArrived((l) => l.filter((x) => !FAMILY.includes(x.name)))
      setGone((g) => [...new Set([...g, ...FAMILY])])
    },
  }
}
export const gateText = (name, time) => `AIS: ${name} arrived at school at ${time} on Fri 19 Feb 2027.`
export const first = (n) => n.split(' ')[0]
