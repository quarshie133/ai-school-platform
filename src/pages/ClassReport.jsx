import { useState } from 'react'
import { ArrowDown, Printer } from 'lucide-react'
import { letterFor, register } from '../data.js'
import { SUBJECT } from '../subjects.js'

const S = ['ELA', 'Math', 'Science', 'Social Studies', 'Bible', 'Art', 'Technology', 'French']
const mark = (v) => 'mark-' + letterFor(v)[0]
const mean = (a) => a.reduce((t, x) => t + x, 0) / a.length

export default function ClassReport() {
  const [by, setBy] = useState(null)
  const list = [...register].sort((a, b) => by === null ? b.average - a.average : a.scores[by] - b.scores[by])
  return (
    <>
      <header className="head"><div><p className="soft">4th Grade, Semester 1</p><h1>Class average {mean(register.flatMap((r) => r.scores)).toFixed(1)}%</h1></div><button type="button" className="btn quiet" onClick={() => print()}><Printer size={24} aria-hidden />Print</button></header>
      <section>
        <div className="tiers">{[['F', '0–59'], ['D', '60–69'], ['C', '70–79'], ['B', '80–89'], ['A', '90–100']].map(([g, r]) => <span key={g}><i className={`mark-${g}`} />{g} <small>{r}</small></span>)}</div>
        <div className="scroll" data-tour="heat"><table className="heat"><thead><tr><th><button type="button" aria-pressed={by === null} onClick={() => setBy(null)}>Best first{by === null && <ArrowDown size={16} aria-hidden />}</button></th>{S.map((s, i) => { const I = SUBJECT[s]; return <th key={s}><button type="button" aria-pressed={by === i} onClick={() => setBy(i)} title={`Lowest ${s} marks first`}><I size={20} aria-hidden /><span>{s}</span></button></th> })}<th><span className="wide-only">Average</span><b className="narrow-only">Avg</b></th></tr></thead>
          <tbody><tr className="mean"><th>Class</th>{S.map((s, i) => <td key={s}><i className="wide-only">{mean(register.map((r) => r.scores[i])).toFixed(1)}</i><i className="narrow-only">{Math.round(mean(register.map((r) => r.scores[i])))}</i></td>)}<td /></tr>
            {list.map((r) => <tr key={r.name}><th scope="row"><small>{r.grade}</small>{r.name}</th>{r.scores.map((v, i) => <td key={i}><span className={mark(v)}>{v}</span></td>)}<td><b>{r.average.toFixed(1)}</b></td></tr>)}</tbody></table></div>
      </section>
    </>
  )
}
