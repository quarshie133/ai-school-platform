import { Link } from 'react-router-dom'
import { Check, ChevronRight, GraduationCap, Sparkles } from 'lucide-react'
import { Homework } from '../components/Homework.jsx'
import { Lessons } from '../components/Lessons.jsx'
import { Ring } from '../components/Ui.jsx'
import { CHILDREN } from '../children.js'
import { events } from '../data.js'
import { useSchool } from '../school.js'
import { useHomework } from '../homework.js'

const me = CHILDREN.Kofi
export default function StudentDay() {
  const { list, left } = useHomework('Kofi')
  const at = useSchool().arrivedAt('Kofi Frimpong')
  return (
    <>
      <header className="hero"><div><p>Friday 19 February. {at ? `You came in at ${at}` : 'Not checked in yet'}</p><h1 aria-live="polite">{left ? <><b>{left}</b> to hand in</> : <><b>All done</b>, Kofi</>}</h1><div className="btns"><Link className="btn yellow" to="/student/results"><GraduationCap size={24} aria-hidden />My results</Link><Link className="btn cream" to="/student/helper"><Sparkles size={24} aria-hidden />Get help</Link></div></div>
        <img src="/photos/robot-close.webp" alt="Students’ hands building a robot" /></header>
      <section><h2>Lessons today</h2><Lessons list={me.lessons} /></section>
      <div className="look">
        <section data-tour="homework"><h2>Homework</h2><Homework child="Kofi" tick /></section>
        <aside className="inside"><h2>This week</h2><Ring value={(list.length - left) / list.length} size={144} width={16} label={`${list.length - left} of ${list.length} done`}>{left ? <b>{list.length - left}/{list.length}</b> : <Check size={56} strokeWidth={2.6} aria-hidden />}<small>done</small></Ring><Link className="btn quiet small" to="/student/results">{me.grade} average<ChevronRight size={20} aria-hidden /></Link></aside>
      </div>
      <section><h2>Coming up</h2><ol className="leaves">{events.filter((e) => e.title !== 'IB assessments' && e.title !== 'PTO meeting').map((e) => <li key={e.title}><span className="leaf"><small>{e.month}</small><b>{e.day}</b></span><p>{e.title}</p></li>)}</ol></section>
    </>
  )
}
