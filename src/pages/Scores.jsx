import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import { Avatar, useToast } from '../components/Ui.jsx'
import { stamp } from '../clock.js'
import { maths, register } from '../data-scores.js'

const COLS = [['Classwork', 20], ['Homework', 20], ['Quiz', 15], ['Project', 15]]
const bad = (v, max) => v !== '' && !(Number(v) >= 0 && Number(v) <= max)

export default function Scores() {
  const say = useToast()
  const [rows, setRows] = useState(() => register.map(({ name }) => {
    const m = maths.find((x) => x[0] === name)
    return { name, marks: m ? m.slice(1, 5).map(String) : name === 'Fatima Issah' ? ['27', '', '', ''] : ['', '', '', ''] }
  }))
  const [all, setAll] = useState(false)
  const set = (i, k, v) => setRows(rows.map((r, j) => j === i ? { ...r, marks: r.marks.map((x, y) => y === k ? v : x) } : r))
  const done = rows.filter((r) => r.marks.every((v, k) => v !== '' && !bad(v, COLS[k][1]))).length
  const wrong = rows.flatMap((r) => r.marks.filter((v, k) => bad(v, COLS[k][1]))).length
  return (
    <>
      <header className="head"><div><p className="soft">4th Grade, Quarter 3</p><h1>Math scores</h1></div><div className="num"><b className="big">{done}</b> of {rows.length}<span className="meter wide"><i style={{ width: `${(done / rows.length) * 100}%` }} /></span></div></header>
      <section data-tour="scores">
        <div className="scroll"><table className="table flush compact marks"><thead><tr><th>Student</th>{COLS.map(([c, m]) => <th key={c}>{c}<small>of {m}</small></th>)}<th className="num">Total<small>of 70</small></th></tr></thead>
          <tbody>{rows.slice(0, all ? 31 : 16).map((r, i) => {
            const w = r.marks.findIndex((v, k) => bad(v, COLS[k][1]))
            const sum = r.marks.reduce((t, v, k) => t + (bad(v, COLS[k][1]) ? 0 : Number(v)), 0)
            return <tr key={r.name}><td><span className="who"><Avatar name={r.name} size={36} /><span>{r.name}{w >= 0 && <small className="low">{COLS[w][0]} is out of {COLS[w][1]}</small>}</span></span></td>{r.marks.map((v, k) => <td key={k}><input className={bad(v, COLS[k][1]) ? 'cell bad' : 'cell'} inputMode="numeric" value={v} aria-invalid={bad(v, COLS[k][1])} aria-label={`${r.name}, ${COLS[k][0]}`} onChange={(e) => set(i, k, e.target.value.trim())} /></td>)}<td className="num"><b>{r.marks.some((v) => v !== '') && w < 0 ? sum : ''}</b></td></tr>
          })}</tbody></table></div>
        <div className="tally"><p className={wrong ? 'low' : 'soft'} role="status">{wrong ? `${wrong} mark${wrong > 1 ? 's' : ''} to fix` : 'All marks fit'}</p><div className="btns">{!all && <button type="button" className="btn quiet small" onClick={() => setAll(true)}>Show all 31</button>}<button type="button" className="btn small" disabled={wrong > 0} onClick={() => { stamp(); say('Scores saved') }}><Check size={20} aria-hidden />Save</button></div></div>
      </section>
      <p className="soft">The quarter exam, out of 30, is added from 16 March. <Link to="/teacher/scores/states">Loading, empty and error</Link></p>
    </>
  )
}
