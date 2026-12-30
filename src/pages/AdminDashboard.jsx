import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Bell, CalendarCheck, ChevronRight, FileText, Flag, PenLine, Receipt, ScanLine, UserPlus, Users, Wallet, X } from 'lucide-react'
import { Building } from '../components/Building.jsx'
import { METHOD, Money } from '../components/Money.jsx'
import { Avatar, Ring, Seg } from '../components/Ui.jsx'
import { cedis, events } from '../data.js'
import { useSchool } from '../school.js'

const EVENT = { exam: PenLine, flag: Flag, people: Users }

function Inside({ name, mode, clear }) {
  const { classes, school } = useSchool()
  const c = classes.find((x) => x.name === name) ?? school
  const fees = mode === 'Fees'
  const share = fees ? c.collected / c.billed : c.present / c.students
  return (
    <aside className="inside" aria-live="polite">
      <div className="head"><h2>{c.name}</h2>{name && <button type="button" className="round" onClick={clear} aria-label="Back to the whole school"><X size={20} /></button>}</div>
      <Ring value={share} size={176} width={20} label={`${(share * 100).toFixed(1)}% ${fees ? 'paid' : 'in school'}`}><b>{(share * 100).toFixed(1)}%</b><small>{fees ? 'paid' : 'in school'}</small></Ring>
      <div className="two">
        {fees
          ? <><div><i className="key" /><b>{c.students - c.debtors}</b><small>paid up</small></div><div><i className="key off" /><b>{c.debtors}</b><small>still owe</small></div></>
          : <><div><i className="key" /><b>{c.present}</b><small>here</small></div><div><i className="key off" /><b>{c.absent}</b><small>away</small></div></>}
      </div>
      {c.teacher && <div className="who"><Avatar name={c.teacher} /><div><p>{c.teacher}</p><p className="label">Homeroom teacher</p></div></div>}
      {fees ? <Link className="btn small" to="/admin/fees/balances"><Wallet size={20} aria-hidden />{cedis(c.owed)} left</Link>
        : <Link className="btn small" to="/admin/announcements"><Bell size={20} aria-hidden />Text parents</Link>}
    </aside>
  )
}

const mins = (t) => { const [, h, m, p] = t.match(/(\d+):(\d+) (am|pm)/); return ((h % 12) + (p === 'pm' ? 12 : 0)) * 60 + +m }
const OTHER = [
  { time: '8:05 am', who: 'Ms. Abena Serwaa Owusu', what: 'Took 4th Grade attendance', Icon: CalendarCheck, to: '/teacher/attendance' },
  { time: '11:20 am', who: 'Nana Akua Sarpong', what: 'Applied for Kindergarten', Icon: UserPlus, to: '/admin/admissions' },
  { time: '12:40 pm', who: 'Mr. Samuel Nii Laryea', what: 'Sent the Ghana Day SMS', Icon: Bell, to: '/admin/announcements' },
]
const FROM = 7 * 60, TO = 16 * 60

function Day() {
  const { payments, arrived, today } = useSchool()
  const pins = [
    ...payments.map((x) => ({ time: x.time, who: x.name, what: `${x.cls}, ${cedis(x.amount)} by ${x.method}`, amount: x.amount, Icon: METHOD[x.method], to: '/admin/fees/record' })),
    ...arrived.map((x) => ({ time: x.time, who: x.name, what: 'Checked in at the gate', Icon: ScanLine, to: '/admin/students' })), ...OTHER,
  ].sort((a, b) => mins(a.time) - mins(b.time))
  const [i, setI] = useState(pins.length - 1)
  const p = pins[i] ?? pins.at(-1)
  return (
    <section>
      <div className="head"><h2>Today</h2><p className="soft">{cedis(today)} received</p></div>
      <div className="dayline">
        {pins.map((x, k) => {
          const size = x.amount ? 34 + Math.sqrt(x.amount) * 0.62 : 48
          return (
            <button key={k} type="button" className={x.amount ? 'pin coin' : 'pin'} aria-pressed={k === i} aria-label={`${x.time}, ${x.who}, ${x.what}`} onClick={() => setI(k)} onPointerEnter={() => setI(k)}
              style={{ left: `${((mins(x.time) - FROM) / (TO - FROM)) * 100}%`, width: size, height: size, '--lift': k % 2 ? '64px' : '8px' }}><x.Icon size={20} aria-hidden /></button>
          )
        })}
      </div>
      <div className="hours">{[7, 9, 11, 1, 3].map((h, k) => <span key={h} style={{ left: `${(k * 120 / (TO - FROM)) * 100}%` }}>{h} {k < 3 ? 'am' : 'pm'}</span>)}</div>
      <Link to={p.to} className="found" aria-live="polite"><Avatar name={p.who} /><div className="grow"><p>{p.who}</p><p className="soft">{p.what}</p></div><span className="soft">{p.time}</span></Link>
    </section>
  )
}

function Away() {
  const { days, weeks } = useSchool()
  const [i, setI] = useState(days.length - 1)
  const d = days[i]
  const max = Math.max(...days.map((x) => x.absent))
  return (
    <section>
      <div className="head"><h2>Away</h2><p aria-live="polite"><b className="big">{d.absent}</b> <span className="soft">{d.label}</span></p></div>
      <div className="days tall" onPointerLeave={() => setI(days.length - 1)}>
        {weeks.map((w) => (
          <ol key={w.week} style={{ flexGrow: Math.max(2.5, w.days.length) }}>{w.days.map((x) => (
            <li key={x.label}><button type="button" aria-label={`${x.label}, ${x.absent} away`} data-on={x === d} onPointerEnter={() => setI(days.indexOf(x))} onFocus={() => setI(days.indexOf(x))} style={{ '--h': `${(x.absent / max) * 100}%` }} /></li>
          ))}</ol>
        ))}
      </div>
      <div className="weeks label">{weeks.map((w) => <span key={w.week} style={{ flexGrow: Math.max(2.5, w.days.length) }}>{w.days[0].label.slice(4)}</span>)}</div>
    </section>
  )
}

export default function AdminDashboard() {
  const { school } = useSchool()
  // What is waiting for the Head of School today.
  const needs = [
    ['/admin/admissions', FileText, '2 applications', 'Waiting for your decision'],
    ['/admin/staff?find=Donkor', Users, '2nd Grade teacher away', 'Mr. Isaac Donkor is on leave'],
    ['/admin/fees/balances', Wallet, `${school.debtors} students still owe`, `${cedis(school.owed)}, due 19 March`],
  ]
  const [mode, setMode] = useState('In school')
  const [room, setRoom] = useState(null)
  return (
    <>
      <header className="hero">
        <div><p>Friday 19 February</p><h1><b>{school.present}</b> in school</h1>
          <div className="btns"><Link className="btn yellow" to="/admin/fees/record"><Receipt size={24} aria-hidden />Take payment</Link><Link className="btn cream" to="/admin/announcements"><Bell size={24} aria-hidden />Tell parents</Link></div></div>
        <img src="/photos/building.webp" alt="The AIS building in East Legon, green with rows of white windows" width="1800" height="526" />
      </header>
      <nav className="needs" aria-label="Needs you" data-tour="needs">{needs.map(([to, I, title, text]) => <Link key={to} to={to}><span className="tour-icon"><I size={24} aria-hidden /></span><span className="grow">{title}<small>{text}</small></span><ChevronRight size={24} aria-hidden /></Link>)}</nav>
      <section>
        <div className="head"><h2>The school right now</h2><div data-tour="mode"><Seg options={['In school', 'Fees']} icons={{ 'In school': Users, Fees: Wallet }} value={mode} onChange={setMode} label="Show" /></div></div>
        <div className="look"><Building mode={mode} picked={room} onPick={setRoom} /><Inside name={room} mode={mode} clear={() => setRoom(null)} /></div>
      </section>
      <div className="pair"><Money action={<Link className="btn quiet small" to="/admin/fees">Fees</Link>} /><Day /></div>
      <div className="pair"><Away />
        <section><h2>Coming up</h2><ol className="leaves">{events.map(({ day, month, title, icon }) => { const I = EVENT[icon]; return <li key={title}><span className="leaf"><small>{month}</small><b>{day}</b></span><I size={24} aria-hidden /><p>{title}</p></li> })}</ol></section>
      </div>
    </>
  )
}
