import { Fragment, useState } from 'react'
import { Coffee, Printer, Soup } from 'lucide-react'
import { Seg } from '../components/Ui.jsx'
import { SUBJECT, TEACHER } from '../subjects.js'
import { timetable } from '../data.js'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
const LESSONS = { ELA: 7, Math: 7, Science: 4, 'Social Studies': 3, Bible: 2, Art: 2, Technology: 2, French: 3 }

export default function Timetable() {
  const [on, setOn] = useState(null)
  const [day, setDay] = useState('Friday') // on a phone, one day at a time
  return (
    <>
      <header className="head"><div><p className="soft">4th Grade, Semester 2</p><h1>Timetable</h1></div><button type="button" className="btn quiet" onClick={() => print()}><Printer size={24} aria-hidden />Print</button></header>
      <section className="stack g24">
        <div className="legend" role="group" aria-label="Pick a subject">{Object.entries(LESSONS).map(([s, n]) => { const I = SUBJECT[s]; return <button key={s} type="button" aria-pressed={on === s} onClick={() => setOn(on === s ? null : s)}><I size={20} aria-hidden />{s}<small>{n}</small></button> })}</div>
        <div className="scroll"><table className="week weekview"><thead><tr><th aria-label="Time" />{DAYS.map((d) => <th key={d} data-today={d === 'Friday'}>{d}</th>)}</tr></thead>
          <tbody>{timetable.map(([time, ...row], i) => (
            <Fragment key={time}>
              {(i === 2 || i === 4) && <tr><td className="gap">{i === 2 ? '10:00' : '12:30'}</td><td className="gap pause" colSpan={5}>{i === 2 ? <><Coffee size={18} aria-hidden />Recess</> : <><Soup size={18} aria-hidden />Lunch</>}</td></tr>}
              <tr><td className="gap">{time}</td>{row.map((s, k) => { const I = SUBJECT[s]; return <td key={k} className={TEACHER[s] ? 'other' : ''} data-on={on === s || undefined} data-dim={(on && on !== s) || undefined}><I size={20} aria-hidden />{s}{TEACHER[s] && <small>{TEACHER[s]}</small>}</td> })}</tr>
            </Fragment>
          ))}</tbody></table>
          <div className="dayview"><Seg options={DAYS.map((d) => d.slice(0, 3))} value={day.slice(0, 3)} onChange={(d) => setDay(DAYS.find((x) => x.startsWith(d)))} label="Day" />
            <ol>{timetable.map(([time, ...row], i) => { const s = row[DAYS.indexOf(day)], I = SUBJECT[s]; return <Fragment key={time}>{(i === 2 || i === 4) && <li className="pause"><time>{i === 2 ? '10:00' : '12:30'}</time>{i === 2 ? 'Recess' : 'Lunch'}</li>}<li className={TEACHER[s] ? 'other' : ''} data-on={on === s || undefined} data-dim={(on && on !== s) || undefined}><time>{time}</time><I size={20} aria-hidden /><span>{s}{TEACHER[s] && <small>{TEACHER[s]}</small>}</span></li></Fragment> })}</ol></div></div>
      </section>
    </>
  )
}
