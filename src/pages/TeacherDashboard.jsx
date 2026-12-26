import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight, Hand, PenLine } from 'lucide-react'
import { Avatar, Ring } from '../components/Ui.jsx'
import { register, timetable } from '../data.js'
import { SUBJECT, TEACHER } from '../subjects.js'

const AWAY = 'Kwabena Amoah'
const today = timetable.map((r) => ({ time: r[0], subject: r[5] }))

export default function TeacherDashboard() {
  const [lesson, setLesson] = useState(0)
  const [who, setWho] = useState('Ama Frimpong')
  const s = register.find((r) => r.name === who)
  const L = today[lesson], Icon = SUBJECT[L.subject]
  return (
    <>
      <header className="hero"><div><p>Friday 19 February</p><h1><b>30</b> of 31 here</h1><div className="btns"><Link className="btn yellow" to="/teacher/attendance"><Hand size={24} aria-hidden />Attendance</Link><Link className="btn cream" to="/teacher/scores"><PenLine size={24} aria-hidden />Scores</Link></div></div>
        <img src="/photos/robot.webp" alt="Students building a robot in class" /></header>
      <section data-tour="day">
        <div className="head"><h2>Your lessons</h2><p className="soft" aria-live="polite">{L.time}</p></div>
        <div className="lessons">{today.map((x, i) => { const I = SUBJECT[x.subject]; return <button key={i} type="button" aria-pressed={i === lesson} onClick={() => setLesson(i)} style={{ flexGrow: x.time.startsWith('2:15') ? 45 : 60 }}><I size={28} aria-hidden /><span>{x.subject}</span><small>{x.time.split('–')[0]}</small></button> })}</div>
        <div className="found"><span className="tour-icon"><Icon size={24} aria-hidden /></span><div className="grow"><p>{L.subject}, 4th Grade</p><p className="soft">{L.time}{TEACHER[L.subject] ? `, ${TEACHER[L.subject]}` : ''}</p></div><Link className="btn quiet small" to="/teacher/scores">Scores</Link></div>
      </section>
      <div className="look flip">
        <section><h2>4th Grade</h2><div className="faces">{register.map((r) => <button key={r.name} type="button" aria-pressed={r.name === who} aria-label={r.name + (r.name === AWAY ? ', away today' : '')} title={r.name} data-away={r.name === AWAY || undefined} onClick={() => setWho(r.name)}><Avatar name={r.name} size={60} /></button>)}</div></section>
        <aside className="inside" aria-live="polite"><h2>{who}</h2><Ring plain value={s.average / 100} size={144} width={16} label={`Semester 1 average ${s.average}%`}><b>{s.average}%</b><small>{s.grade}</small></Ring><p><span className={who === AWAY ? 'dot part' : 'dot'} />{who === AWAY ? 'Away today' : 'Here today'}</p><Link className="btn small" to="/teacher/report">Class report<ChevronRight size={20} aria-hidden /></Link></aside>
      </div>
      <Link className="found task" to="/teacher/scores"><Ring value={12 / 31} size={72} width={10} label="12 of 31 done"><small>12/31</small></Ring><div className="grow"><h3>Math scores</h3><p className="soft">19 students left</p></div><ChevronRight size={28} aria-hidden /></Link>
    </>
  )
}
