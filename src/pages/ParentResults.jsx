import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Printer } from 'lucide-react'
import { ChildPick } from '../components/ChildPick.jsx'
import { ReportSheet, useLayout } from '../components/ReportSheet.jsx'
import { Avatar, Ring } from '../components/Ui.jsx'
import { CHILDREN } from '../children.js'
import { MEANING, pointsFor } from '../data.js'
import { useKept } from '../store.js'
import { SUBJECT } from '../subjects.js'

/** Parents switch between children. A student sees only their own: `only`. */
export default function ParentResults({ only }) {
  const [params, setParams] = useSearchParams()
  const [kept, setChild] = useKept('child', 'Ama')
  const child = only ?? (params.get('child') in CHILDREN ? params.get('child') : kept)
  const [picked, setPicked] = useState(null)
  useEffect(() => { setPicked(null) }, [params]) // a new search opens its own subject
  const open = picked ?? Number(params.get('subject') ?? 0)
  const setOpen = (i) => setPicked(i ?? -1)
  const c = CHILDREN[child]
  const [layout] = useLayout()
  return (
    <>
      {only ? <h1>My results</h1> : <ChildPick child={child} setChild={(n) => { setChild(n); setPicked(null); setParams({}, { replace: true }) }} />}
      <div className="reportcard"><div className="stack g32">
      <div className="feebox"><Ring plain value={c.average / 100} size={136} width={18} label={`Average ${c.average}%`}><b className="mid">{c.average}%</b></Ring><div className="grow"><p className="label">Semester 1</p><h2>{c.grade} average</h2><p className="soft">{c.honor ? 'On track for the A/B Honor Roll' : `${c.present} days`}</p></div></div>
      </div><ul className="subjects">{c.results.map(([s, q1, q2, v, g], i) => { const I = SUBJECT[s]; return (
        <li key={s}><button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}><I size={24} aria-hidden /><span className="grow">{s}<span className="meter wide"><i style={{ width: `${v}%` }} /></span></span><b>{g}</b></button>
          {open === i && <div className="opened"><div><small>Q1</small><b>{q1}</b></div><div><small>Q2</small><b>{q2}</b></div><p>{c.gpa ? `${pointsFor(g).padEnd(4, '0')} GPA points` : MEANING[g[0]]}</p></div>}</li>
      ) })}</ul>
      <div className="stack g32 remarks">
      <div className="says"><Avatar name={c.teacher} /><div className="bubble"><p>{c.says}</p><p className="label">{c.teacher}</p></div></div>
      <div className="says"><Avatar name="Mr. Samuel Nii Laryea" /><div className="bubble"><p>{c.head}</p><p className="label">Mr. Samuel Nii Laryea, Head of School</p></div></div>
      <button type="button" className="btn quiet" onClick={() => print()}><Printer size={24} aria-hidden />Print report</button><p className="soft">Prints in the school’s {layout} layout.</p>
      </div></div>
      <div className="printme onlyprint"><ReportSheet child={child} layout={layout} /></div>
    </>
  )
}
