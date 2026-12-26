import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, ChevronRight } from 'lucide-react'
import { ChildPick } from '../components/ChildPick.jsx'
import { Ring } from '../components/Ui.jsx'
import { CHILDREN, schoolDays } from '../children.js'
import { cedis, news } from '../data.js'
import { SUBJECT } from '../subjects.js'

export default function ParentHome() {
  const [child, setChild] = useState('Ama')
  const [day, setDay] = useState(null)
  const c = CHILDREN[child]
  return (
    <>
      <div className="cover"><img src="/photos/paintings.webp" alt="Paintings held up by AIS students" /><ChildPick child={child} setChild={(n) => { setChild(n); setDay(null) }} /></div>
      <h1 className="here"><span className="okmark"><Check size={32} strokeWidth={3} aria-hidden /></span>{child} is in school</h1>
      <Link to="/parent/fees" className="feebox" data-tour="fees"><Ring value={(c.fee - c.owes) / c.fee} size={120} width={16} label={`${cedis(c.fee - c.owes)} of ${cedis(c.fee)} paid`}><b className="mid">{Math.floor(((c.fee - c.owes) / c.fee) * 100)}%</b><small>paid</small></Ring><div className="grow"><p className="label">Left to pay</p><h2>{cedis(c.owes)}</h2><span className="btn small">Pay</span></div></Link>
      <section><div className="head"><h2>In school</h2><p className="soft" aria-live="polite">{day ?? `${30 - c.off.length} of 30 days`}</p></div>
        <div className="dots">{schoolDays.map((d) => { const off = c.off.includes(d); return <button key={d} type="button" data-off={off || undefined} aria-label={`${d}, ${off ? 'away' : 'here'}`} onClick={() => setDay(`${d}, ${off ? 'away' : 'here'}`)} /> })}</div></section>
      <section><div className="head"><h2>Results</h2><Link to="/parent/results">{c.grade} average</Link></div>
        <ul className="lolly">{[...c.results].sort((a, b) => b[3] - a[3]).slice(0, 4).map(([s, , , v, g]) => { const I = SUBJECT[s]; return <li key={s}><I size={22} aria-label={s} /><span className="meter wide"><i style={{ width: `${v}%` }} /></span><b>{g}</b></li> })}</ul></section>
      <Link to="/parent/news" className="found"><span className="leaf"><small>Mar</small><b>5</b></span><div className="grow"><h3>{news[0][1]}</h3><p className="soft">Traditional dress is welcome</p></div><ChevronRight size={24} aria-hidden /></Link>
    </>
  )
}
