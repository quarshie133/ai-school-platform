import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Check, ChevronRight, House, MessageCircle } from 'lucide-react'
import { ChildPick } from '../components/ChildPick.jsx'
import { Homework } from '../components/Homework.jsx'
import { Lessons } from '../components/Lessons.jsx'
import { Ring } from '../components/Ui.jsx'
import { CHILDREN, schoolDays } from '../children.js'
import { cedis, news } from '../data.js'
import { useSchool } from '../school.js'
import { useKept } from '../store.js'
import { SUBJECT } from '../subjects.js'

export default function ParentHome() {
  const [child, setChild] = useKept('child', 'Ama')
  const asked = useSearchParams()[0].get('child') // an alert opens the child it is about
  useEffect(() => { if (asked in CHILDREN) setChild(asked) }, [asked, setChild])
  const [day, setDay] = useState(null)
  const { owes, isIn, arrivedAt, pending } = useSchool()
  const who = child + ' Frimpong', here = isIn(who), left = owes(who)
  const c = CHILDREN[child]
  const away = here ? c.off : [...c.off, 'Fri 19 Feb']
  return (
    <>
      <div className="cover"><img src="/photos/paintings.webp" alt="Paintings held up by AIS students" /><ChildPick child={child} setChild={(n) => { setChild(n); setDay(null) }} /></div>
      <div className="family">
        <div className="side-a">
          <div className="here"><span className="okmark" data-off={!here || undefined}>{here ? <Check size={32} strokeWidth={3} aria-hidden /> : <House size={28} aria-hidden />}</span><div className="grow" aria-live="polite"><h1>{child} is {here ? 'in school' : 'not in school'}</h1><p className="label">{here ? `Checked in at ${arrivedAt(who)}` : 'No check-in at the gate today'}</p></div></div>
          <Link className="btn quiet small ask" data-tour="ask" to={`/parent/messages?child=${child}%20Frimpong`}><MessageCircle size={20} aria-hidden />Message {c.teacher.split(' ')[0]} {c.teacher.split(' ').at(-1)}</Link>
          <section className="p-lessons"><h2>Lessons today</h2><Lessons list={c.lessons} /></section>
          <section className="p-work"><h2>Homework</h2><Homework child={child} /></section>
        </div>
        <div className="side-b">
          <Link to="/parent/fees" className="feebox" data-tour="fees"><Ring value={(c.fee - left) / c.fee} size={120} width={16} label={`${cedis(c.fee - left)} of ${cedis(c.fee)} paid`}><b className="mid">{Math.floor(((c.fee - left) / c.fee) * 100)}%</b><small>paid</small></Ring><div className="grow"><p className="label">Left to pay</p><h2>{cedis(left)}</h2>{pending > 0 && <p className="label">{cedis(pending)} being checked</p>}<span className="btn small">{left ? 'Pay' : 'All paid'}</span></div></Link>
          <section className="p-days"><div className="head"><h2>In school</h2><p className="soft" aria-live="polite">{day ?? `${30 - away.length} of 30 days`}</p></div>
            <div className="dots">{schoolDays.map((d) => { const off = away.includes(d); return <button key={d} type="button" data-off={off || undefined} aria-label={`${d}, ${off ? 'away' : 'here'}`} onClick={() => setDay(`${d}, ${off ? 'away' : 'here'}`)} /> })}</div></section>
          <section className="p-results"><div className="head"><h2>Results</h2><Link to="/parent/results">{c.grade} average</Link></div>
            <ul className="lolly">{[...c.results].sort((a, b) => b[3] - a[3]).slice(0, 4).map(([s, , , v, g]) => { const I = SUBJECT[s]; return <li key={s}><I size={22} aria-hidden /><span className="lolly-name">{s}<span className="meter wide"><i style={{ width: `${v}%` }} /></span></span><b>{g}</b></li> })}</ul></section>
          <Link to="/parent/news" className="found p-news"><span className="leaf"><small>Mar</small><b>5</b></span><div className="grow"><h3>{news[0][1]}</h3><p className="soft">Traditional dress is welcome</p></div><ChevronRight size={24} aria-hidden /></Link>
        </div>
      </div>
    </>
  )
}
