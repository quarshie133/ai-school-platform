import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ChevronRight, Hand, MessageCircle, PenLine } from 'lucide-react'
import { Avatar, Ring } from '../components/Ui.jsx'
import { useMessages } from '../messages.js'
import { register, timetable } from '../data.js'
import { useSchool } from '../school.js'
import { SUBJECT, TEACHER } from '../subjects.js'

const today = timetable.map((r) => ({ time: r[0], subject: r[5] }))

export default function TeacherDashboard() {
  const { isIn, arrivedAt } = useSchool()
  const here = register.filter((r) => isIn(r.name)).length
  const [lesson, setLesson] = useState(0)
  const [params, setParams] = useSearchParams()
  const s = register.find((r) => r.name === params.get('student')) ?? register.find((r) => r.name === 'Ama Frimpong')
  const who = s.name
  const setWho = (n) => setParams({ student: n }, { replace: true, preventScrollReset: true })
  const { threads } = useMessages('teacher')
  const chat = threads.find((t) => t.isNew) ?? threads.find((t) => t.child === 'Kwabena Amoah')
  const L = today[lesson], Icon = SUBJECT[L.subject]
  return (
    <>
      <header className="hero"><div><p>Friday 19 February</p><h1><b>{here}</b> of 31 here</h1><div className="btns"><Link className="btn yellow" to="/teacher/attendance"><Hand size={24} aria-hidden />Attendance</Link><Link className="btn cream" to="/teacher/scores"><PenLine size={24} aria-hidden />Scores</Link></div></div>
        <img src="/photos/drawing.webp" alt="A student drawing with a pencil" /></header>
      <section data-tour="day">
        <div className="head"><h2>Your lessons</h2><p className="soft" aria-live="polite">{L.time}</p></div>
        <div className="lessons">{today.map((x, i) => { const I = SUBJECT[x.subject]; return <button key={i} type="button" aria-pressed={i === lesson} onClick={() => setLesson(i)} style={{ flexGrow: x.time.startsWith('2:15') ? 45 : 60 }}><I size={28} aria-hidden /><span>{x.subject}</span><small>{x.time.split('–')[0]}</small></button> })}</div>
        <div className="found"><span className="tour-icon"><Icon size={24} aria-hidden /></span><div className="grow"><p>{L.subject}, 4th Grade</p><p className="soft">{L.time}{TEACHER[L.subject] ? `, ${TEACHER[L.subject]}` : ''}</p></div><Link className="btn quiet small" to="/teacher/scores">Scores</Link></div>
      </section>
      <div className="look flip">
        <section><h2>4th Grade</h2><div className="faces">{register.map((r) => <button key={r.name} type="button" aria-pressed={r.name === who} aria-label={r.name + (!isIn(r.name) ? ', away today' : '')} title={r.name} data-away={!isIn(r.name) || undefined} onClick={() => setWho(r.name)}><Avatar name={r.name} size={60} /></button>)}</div></section>
        <aside className="inside" aria-live="polite"><h2>{who}</h2><Ring plain value={s.average / 100} size={144} width={16} label={`Semester 1 average ${s.average}%`}><b>{s.average}%</b><small>{s.grade}</small></Ring><p><span className={isIn(who) ? 'dot' : 'dot part'} />{!isIn(who) ? 'Away today' : arrivedAt(who) ? `In at ${arrivedAt(who)}` : 'Here today'}</p><Link className="btn small" to="/teacher/report">Class report<ChevronRight size={20} aria-hidden /></Link></aside>
      </div>
      <div className="pair tight"><Link className="found task" to="/teacher/scores"><Ring value={12 / 31} size={72} width={10} label="12 of 31 done"><small>12/31</small></Ring><div className="grow"><h3>Math scores</h3><p className="soft">19 students left</p></div><ChevronRight size={28} aria-hidden /></Link>
        <Link className="found task" to={`/teacher/messages?child=${encodeURIComponent(chat.child)}`}><Avatar name={chat.who} size={72} /><div className="grow"><h3>{chat.who}</h3><p className="soft one-line">{chat.list.at(-1).text}</p></div>{chat.isNew ? <i className="ping" /> : <MessageCircle size={28} aria-hidden />}</Link></div>
    </>
  )
}
