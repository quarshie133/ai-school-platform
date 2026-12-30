import { Avatar, Ring } from './Ui.jsx'
import { CHILDREN } from '../children.js'
import { scale } from '../data.js'
import { useKept } from '../store.js'
import { SUBJECT } from '../subjects.js'

export const LAYOUTS = ['Classic', 'Modern', 'Compact']
/** The school picks one layout, and parents and students print the same one. */
export const useLayout = () => useKept('layout', 'Classic')
const HEAD = 'Mr. Samuel Nii Laryea'
const NUMBER = { Ama: 'AIS/2020/0147', Kofi: 'AIS/2017/0082' }
const SCHOOL = 'American International School, Ghana'
const letters = scale.map((g) => `${g.letter} ${g.range}`).join(', ') + '.'

export function ReportSheet({ child = 'Ama', layout }) {
  const c = CHILDREN[child], name = child + ' Frimpong'
  const honor = c.honor ? 'On track for A/B, no grade below B-' : 'Not this semester'
  const p = { c, name, id: NUMBER[child], honor, conduct: child === 'Ama' ? 'E, excellent' : null }
  return layout === 'Modern' ? <Modern {...p} /> : layout === 'Compact' ? <Compact {...p} /> : <Classic {...p} />
}

function Classic({ c, name, id, honor, conduct }) {
  return (
    <div className="report classic">
      <header><h2>{SCHOOL}</h2><p>No. 1 Jungle Road, East Legon, Accra</p><h3>Semester 1 report, 2026/2027</h3></header>
      <dl className="facts4"><div><dt>Student</dt><dd>{name}</dd></div><div><dt>Class</dt><dd>{c.cls}</dd></div><div><dt>Admission number</dt><dd>{id}</dd></div><div><dt>Attendance</dt><dd>{c.present} days</dd></div></dl>
      <table><thead><tr><th>Subject</th><th>Quarter 1</th><th>Quarter 2</th><th>Semester</th><th>Grade</th></tr></thead>
        <tbody>{c.results.map(([s, q1, q2, v, g]) => <tr key={s}><th scope="row">{s}</th><td>{q1}</td><td>{q2}</td><td><b>{v}</b></td><td><b>{g}</b></td></tr>)}</tbody>
        <tfoot><tr><th scope="row">Average</th><td colSpan={2} /><td><b>{c.average}%</b></td><td><b>{c.grade}</b></td></tr></tfoot></table>
      <dl className="lines">{conduct && <div><dt>Conduct</dt><dd>{conduct}</dd></div>}<div><dt>Honor Roll</dt><dd>{honor}</dd></div><div><dt>Homeroom teacher</dt><dd>{c.says}</dd></div><div><dt>Head of School</dt><dd>{c.head}</dd></div></dl>
      <div className="signs"><p>{c.teacher}<small>Homeroom teacher</small></p><p>{HEAD}<small>Head of School</small></p></div>
      <p className="key4">{letters} All marks are percentages.</p>
    </div>
  )
}

function Modern({ c, name, id, honor, conduct }) {
  return (
    <div className="report modern">
      <header><div><p>{SCHOOL}</p><h1>{name}</h1><p>{c.cls}, {id}. Semester 1, 2026/2027</p></div><Ring value={c.average / 100} size={136} width={16} label={`Average ${c.average}%`}><b>{c.average}%</b><small>{c.grade}</small></Ring></header>
      <ul className="tilesr">{c.results.map(([s, q1, q2, v, g]) => { const I = SUBJECT[s]; return <li key={s} className={`mark-${g[0]}`}><I size={24} aria-hidden /><b>{g}</b><span>{s}</span><small>{v}% (Q1 {q1}, Q2 {q2})</small></li> })}</ul>
      <dl className="facts4"><div><dt>Attendance</dt><dd>{c.present} days</dd></div>{conduct && <div><dt>Conduct</dt><dd>{conduct}</dd></div>}<div><dt>Honor Roll</dt><dd>{honor}</dd></div></dl>
      <div className="voices">{[[c.teacher, 'Homeroom teacher', c.says], [HEAD, 'Head of School', c.head]].map(([who, job, t]) => <div className="says" key={job}><Avatar name={who} /><div className="bubble"><p>{t}</p><p className="label">{who}, {job}</p></div></div>)}</div>
    </div>
  )
}

function Compact({ c, name, id, honor, conduct }) {
  return (
    <div className="report compact">
      <header><div><h2>{name}</h2><p>{c.cls}, {id}</p></div><div><h2>{c.average}%, {c.grade}</h2><p>Semester 1, 2026/2027</p></div></header>
      <ul className="two4">{c.results.map(([s, q1, q2, v, g]) => <li key={s}><span>{s}</span><small>{q1}, {q2}</small><b>{v}</b><b>{g}</b></li>)}</ul>
      <p><b>Attendance</b> {c.present} days. {conduct && <><b>Conduct</b> {conduct}. </>}<b>Honor Roll</b> {honor}.</p>
      <p><b>{c.teacher}</b> {c.says}</p><p><b>{HEAD}</b> {c.head}</p>
      <p className="key4">{SCHOOL}. Small figures are Quarter 1 and Quarter 2.</p>
    </div>
  )
}
