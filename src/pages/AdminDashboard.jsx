import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Banknote, Bell, CalendarCheck, CreditCard, FileText, Flag, Landmark, PenLine, Receipt, Smartphone, UserPlus, Users, Wallet, X } from 'lucide-react'
import { Building } from '../components/Building.jsx'
import { Avatar, Ring, Seg } from '../components/Ui.jsx'
import { cedis, classes, days, events, weeks, methods, payments, school } from '../data.js'

const METHOD = { MoMo: Smartphone, Cash: Banknote, Bank: Landmark, Card: CreditCard }
const EVENT = { exam: PenLine, flag: Flag, people: Users }

function Inside({ name, mode, clear }) {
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

const SHADES = ['s0', 's1', 's2', 's3']
function Money() {
  const parts = [...methods.map((m, i) => ({ ...m, cls: SHADES[i], Icon: METHOD[m.name] })), { name: 'Not paid yet', amount: school.owed, cls: 'owe', Icon: Wallet }]
  const [on, setOn] = useState(null)
  const now = parts.find((p) => p.name === on) ?? { name: 'Collected this semester', amount: school.collected }
  return (
    <section data-tour="money">
      <div className="head"><div aria-live="polite"><p className="soft">{now.name}</p><h1 className="num-l">{cedis(now.amount)}</h1></div><Link className="btn quiet small" to="/admin/fees">Fees</Link></div>
      <div className="flow" onPointerLeave={() => setOn(null)}>
        {parts.map(({ name, amount, cls, Icon }) => (
          <button key={name} type="button" className={cls} style={{ flexGrow: amount }} data-dim={on && on !== name ? true : undefined} aria-label={`${name}, ${cedis(amount)}`}
            onPointerEnter={() => setOn(name)} onFocus={() => setOn(name)} onBlur={() => setOn(null)} onClick={() => setOn(name)}><Icon size={24} aria-hidden /><span>{name === 'Not paid yet' ? 'Unpaid' : name}</span></button>
        ))}
      </div>
    </section>
  )
}

const mins = (t) => { const [, h, m, p] = t.match(/(\d+):(\d+) (am|pm)/); return ((h % 12) + (p === 'pm' ? 12 : 0)) * 60 + +m }
const OTHER = [
  { time: '8:05 am', who: 'Ms. Abena Serwaa Owusu', what: 'Took 4th Grade attendance', Icon: CalendarCheck, to: '/teacher/attendance' },
  { time: '11:20 am', who: 'Nana Akua Sarpong', what: 'Applied for Kindergarten', Icon: UserPlus, to: '/admin/admissions' },
  { time: '12:40 pm', who: 'Mr. Samuel Nii Laryea', what: 'Sent the Ghana Day SMS', Icon: Bell, to: '/admin/announcements' },
]
const PINS = [...payments.map(([id, time, who, cls, method, amount]) => ({ time, who, what: `${cls}, ${cedis(amount)} by ${method}`, amount, id, Icon: METHOD[method], to: '/admin/fees/record' })), ...OTHER].sort((a, b) => mins(a.time) - mins(b.time))
const FROM = 7 * 60, TO = 15.5 * 60

function Day() {
  const [i, setI] = useState(PINS.length - 1)
  const p = PINS[i]
  return (
    <section>
      <div className="head"><h2>Today</h2><p className="soft">{cedis(payments.reduce((t, x) => t + x[5], 0))} received</p></div>
      <div className="dayline">
        {PINS.map((x, k) => {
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
  const [i, setI] = useState(days.length - 1)
  const d = days[i]
  const max = Math.max(...days.map((x) => x.absent))
  return (
    <section>
      <div className="head"><h2>Away</h2><p aria-live="polite"><b className="big">{d.absent}</b> <span className="soft">{d.label}</span></p></div>
      <div className="days tall" onPointerLeave={() => setI(days.length - 1)}>
        {weeks.map((w) => (
          <ol key={w.week} style={{ flexGrow: w.days.length }}>{w.days.map((x) => (
            <li key={x.label}><button type="button" aria-label={`${x.label}, ${x.absent} away`} data-on={x === d} onPointerEnter={() => setI(days.indexOf(x))} onFocus={() => setI(days.indexOf(x))} style={{ '--h': `${(x.absent / max) * 100}%` }} /></li>
          ))}</ol>
        ))}
      </div>
      <div className="weeks label">{weeks.map((w) => <span key={w.week} style={{ flexGrow: w.days.length }}>{w.days[0].label.slice(4)}</span>)}</div>
    </section>
  )
}

export default function AdminDashboard() {
  const [mode, setMode] = useState('In school')
  const [room, setRoom] = useState(null)
  return (
    <>
      <header className="hero">
        <div><p>Friday 19 February</p><h1><b>{school.present}</b> in school</h1>
          <div className="btns"><Link className="btn yellow" to="/admin/fees/record"><Receipt size={24} aria-hidden />Take payment</Link><Link className="btn cream" to="/admin/admissions"><FileText size={24} aria-hidden />2 applications</Link></div></div>
        <img src="/photos/building.webp" alt="The AIS building in East Legon, green with rows of white windows" width="1800" height="526" />
      </header>
      <section>
        <div className="head"><h2>The school right now</h2><div data-tour="mode"><Seg options={['In school', 'Fees']} icons={{ 'In school': Users, Fees: Wallet }} value={mode} onChange={setMode} label="Show" /></div></div>
        <div className="look"><Building mode={mode} picked={room} onPick={setRoom} /><Inside name={room} mode={mode} clear={() => setRoom(null)} /></div>
      </section>
      <div className="pair"><Money /><Day /></div>
      <div className="pair"><Away />
        <section><h2>Coming up</h2><ol className="leaves">{events.map(({ day, month, title, icon }) => { const I = EVENT[icon]; return <li key={title}><span className="leaf"><small>{month}</small><b>{day}</b></span><I size={24} aria-hidden /><p>{title}</p></li> })}</ol></section>
      </div>
    </>
  )
}
