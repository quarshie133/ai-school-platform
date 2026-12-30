import { Link } from 'react-router-dom'
import { CloudOff, Phone } from 'lucide-react'
import { Portrait } from '../components/Portrait.jsx'
import { useGate, useSchool } from '../school.js'

const mins = (t) => { const [, h, m] = t.match(/(\d+):(\d+)/); return h * 60 + +m }
export default function GateToday() {
  const { school, students, arrivedAt, isIn } = useSchool()
  const { queue } = useGate()
  const away = students.filter((s) => !isIn(s.name) && !queue.some((q) => q.name === s.name))
  const list = [...students.filter((s) => isIn(s.name)).map((s) => ({ s, time: arrivedAt(s.name) })), ...queue.flatMap((q) => { const s = students.find((x) => x.name === q.name); return s ? [{ s, time: q.time, wait: true }] : [] })].sort((a, b) => mins(b.time) - mins(a.time))
  return (
    <>
      <header className="head"><div><p className="soft">{school.present} in, {school.absent} away</p><h1>Arrivals</h1></div></header>
      <div className="pair">
        <section><h2>Not here yet</h2>{away.length ? <ul className="faceslist">{away.map((s) => <li key={s.id}><Portrait name={s.name} /><div className="grow"><p>{s.name}</p><p className="label">{s.cls}, {s.guardian}</p></div><a className="round" href={`tel:${s.phone.replace(/ /g, '')}`} aria-label={`Call ${s.guardian}`}><Phone size={20} /></a></li>)}</ul> : <p className="soft">All twelve sample students are in.</p>}<Link className="btn quiet small" style={{ marginTop: 16 }} to="/gate">Check someone in</Link></section>
        <section><h2>Checked in</h2><ul className="faceslist">{list.map(({ s, time, wait }) => <li key={s.id}><Portrait name={s.name} /><div className="grow"><p>{s.name}</p><p className="label">{s.cls}</p></div><div className="num"><p><b>{time}</b></p>{wait && <p className="label"><CloudOff size={14} aria-hidden /> Waiting</p>}</div></li>)}</ul></section>
      </div>
      <p className="soft">Showing the {students.length} students in this sample.</p>
    </>
  )
}
