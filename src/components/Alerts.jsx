import { Link } from 'react-router-dom'
import { Ban, Banknote, BookOpenCheck, CalendarCheck, CloudOff, FileCheck, Flag, MessageCircle, PenLine, ScanLine, UserPlus } from 'lucide-react'
import { Sheet } from './Sheet.jsx'
import { useKept } from '../store.js'
import { minutes } from '../clock.js'
import { useMessages } from '../messages.js'
import { dueDay, dueText, useHomework, useSetWork } from '../homework.js'
import raw from '../data.json'
import { cedis, students } from '../data.js'
import { FAMILY, first, useCards, useGate, useSchool } from '../school.js'
import { METHOD } from './Money.jsx'

const NEVER = {}
const newest = (rows) => rows.sort((a, b) => minutes(b.when) - minutes(a.when))
const GHANA_DAY = { Icon: Flag, title: 'Ghana Day', text: 'Friday 5 March. Traditional dress is welcome.', when: '8:12 am' }

export function useAlerts(role) {
  const { threads } = useMessages(role)
  const { left } = useHomework('Kofi')
  const { work } = useSetWork()
  const [took] = useKept('register', '8:05 am')
  const [seen, setSeen] = useKept('alerts', NEVER)
  const chat = threads.filter((t) => t.isNew).map((t) => ({ Icon: MessageCircle, title: t.who, text: t.list.at(-1).text, when: t.list.at(-1).when.replace('Fri 19 Feb, ', ''), to: `/${role}/messages?child=${encodeURIComponent(t.child)}` }))
  const { payments, paid, slips, waiting, school, classes, arrived, arrivedAt, isIn } = useSchool()
  const { queue } = useGate()
  const { card } = useCards()
  const mine = FAMILY.filter(isIn), fourth = classes.find((c) => c.name === '4th Grade'), slip = slips.at(-1)
  const money = (rows, to) => [...rows].reverse().map((p) => ({ Icon: METHOD[p.method], title: `${cedis(p.amount)} received`, text: `${p.name}, by ${p.method}`, when: p.time, to }))
  const rest = raw.activity.filter(([, what]) => !what.includes('received')).map(([when, what, by]) => {
    const [Icon, to] = what.includes('SMS') ? [Flag, '/admin/announcements'] : what.includes('application') ? [UserPlus, '/admin/admissions'] : [CalendarCheck, '/admin/classes']
    return { Icon, title: Icon === CalendarCheck ? `4th Grade attendance taken: ${fourth.present} of ${fourth.students} present` : what, text: by, when: Icon === CalendarCheck ? took : when, to }
  })
  const list = {
    finance: [...waiting.map((x) => ({ Icon: FileCheck, title: `${cedis(x.amount)} slip to check`, text: 'From Mrs. Akosua Frimpong', to: '/finance/slips' })), ...money(payments, '/finance')],
    gate: [...(queue.length ? [{ Icon: CloudOff, title: `${queue.length} waiting to send`, text: 'Go online to send them', to: '/gate/today' }] : []), ...students.filter((x) => card(x).stopped).map((x) => ({ Icon: Ban, title: 'Card stopped', text: `${x.name}, ${x.cls}`, to: '/gate' })), { Icon: CalendarCheck, title: `${school.present} in school`, text: `${school.absent} away`, to: '/gate/today' }],
    admin: newest([...[...arrived].reverse().map((x) => ({ Icon: ScanLine, title: `${x.name} checked in`, text: 'At the gate', when: x.time, to: '/admin/students' })), ...money(payments.slice(6), '/admin/fees/balances'), ...rest]),
    teacher: [...chat, { Icon: PenLine, title: 'Math scores', text: '19 students left', to: '/teacher/scores' }, { Icon: CalendarCheck, title: 'Attendance taken', text: `${fourth.present} of ${fourth.students} present`, when: took, to: '/teacher/attendance' }],
    parent: [...chat, ...(slip?.state === 'returned' ? [{ Icon: FileCheck, title: 'Bank slip sent back', text: 'Please send it again', to: '/parent/fees' }] : slip?.state === 'waiting' ? [{ Icon: FileCheck, title: `${cedis(slip.amount)} slip being checked`, text: 'Finance has it', to: '/parent/fees?step=sent' }] : []), ...newest([...work.filter((w) => w.time && w.cls === '4th Grade').map((w) => ({ Icon: BookOpenCheck, title: 'New homework for Ama', text: `${w.subject}: ${w.title}. Due ${dueDay(dueText(w.due))}.`, when: w.time, to: '/parent?child=Ama' })), ...money(paid.filter((p) => FAMILY.includes(p.name)), '/parent/fees'), { Icon: Banknote, title: 'GH₵ 600 received', text: 'For Kofi, by MoMo', when: '8:16 am', to: '/parent/fees' }, { ...GHANA_DAY, to: '/parent/news' }, { Icon: Banknote, title: 'GH₵ 500 received', text: 'For Ama, in cash', when: '7:36 am', to: '/parent/fees' }, ...(mine.length ? [{ Icon: ScanLine, title: `${mine.map(first).join(' and ')} ${mine.length > 1 ? 'are' : 'is'} at school`, text: mine.map((n) => `${first(n)} ${arrivedAt(n)}`).join(', '), when: arrivedAt(mine.at(-1)), to: '/parent' }] : [])])],
    student: [...(arrivedAt('Kofi Frimpong') ? [{ Icon: ScanLine, title: 'You are checked in', text: 'At the gate', when: arrivedAt('Kofi Frimpong'), to: '/student/card' }] : []), ...(left ? [{ Icon: PenLine, title: left === 1 ? '1 thing to hand in' : `${left} things to hand in`, text: 'Tick each one when it’s done', to: '/student' }] : []), { ...GHANA_DAY, to: '/student/news' }],
  }[role]
  const key = list.map((x) => x.title + x.text).join('|')
  return { list, fresh: seen[role] !== key, markSeen: () => setSeen((s) => ({ ...s, [role]: key })) }
}

export const Alerts = ({ list, onClose }) => (
  <Sheet title="What’s new" onClose={onClose}>
    <ul className="alerts">{list.map((x) => <li key={x.title + x.text + x.when}><Link to={x.to} onClick={onClose}><span className="tour-icon"><x.Icon size={22} aria-hidden /></span><span className="grow"><b>{x.title}</b><small>{x.text}</small></span>{x.when && <small className="when">{x.when}</small>}</Link></li>)}</ul>
  </Sheet>
)
