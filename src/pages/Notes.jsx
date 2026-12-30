import { useEffect, useRef, useState } from 'react'
import { Check, Printer, RotateCcw, Sparkles } from 'lucide-react'
import { Sim, useToast } from '../components/Ui.jsx'
import { draftFor, FIELDS, QUARTERS, sizeOf, TEACHES, useNotes, weekOf, weeksIn } from '../notes.js'
import { stamp } from '../clock.js'
import { SUBJECT } from '../subjects.js'

function Grow({ label, value, onChange }) {
  const box = useRef()
  useEffect(() => { const fit = () => { box.current.style.height = 'auto'; box.current.style.height = box.current.scrollHeight + 4 + 'px' }; fit(); addEventListener('resize', fit); return () => removeEventListener('resize', fit) }, [value])
  return <label className="field"><span className="label">{label}</span><textarea ref={box} rows={1} value={value} onChange={(e) => onChange(e.target.value)} /></label>
}

export default function Notes() {
  const say = useToast()
  const [notes, setNotes] = useNotes()
  const [at, setAt] = useState({ quarter: 'Quarter 3', week: 7, cls: '4th Grade', subject: 'Mathematics' })
  const [busy, setBusy] = useState(false)
  const { quarter, week, cls, subject } = at
  const key = [quarter, week, cls, subject].join('|')
  const note = notes[key]
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])
  const move = (x) => { clearTimeout(timer.current); setBusy(false); setAt((a) => { const b = { ...a, ...x }; return { ...b, week: Math.min(b.week, weeksIn(b.quarter)), subject: TEACHES[b.cls].includes(b.subject) ? b.subject : TEACHES[b.cls][0] } }) }
  const put = (x) => setNotes((n) => ({ ...n, [key]: { ...n[key], ...x } }))
  const draft = () => { setBusy(true); timer.current = setTimeout(() => { setBusy(false); put({ text: draftFor(cls, subject, week), saved: false }) }, 900) }
  const saved = Object.entries(notes).filter(([, n]) => n.saved)
  const pick = (label, k, list, name = (x) => x) => <label className="field"><span className="label">{label}</span><select value={at[k]} onChange={(e) => move({ [k]: k === 'week' ? +e.target.value : e.target.value })}>{list.map((x) => <option key={x} value={x}>{name(x)}</option>)}</select></label>
  const Icon = SUBJECT[subject]
  return (
    <>
      <header className="head"><div><p className="soft">Week of {weekOf(quarter, week)}</p><h1>Lesson notes</h1></div><Sim>Simulated AI</Sim></header>
      <section className="noteform" data-tour="note">
        {pick('Quarter', 'quarter', QUARTERS)}{pick('Week', 'week', Array.from({ length: weeksIn(quarter) }, (_, i) => i + 1), (x) => `Week ${x}`)}{pick('Class', 'cls', Object.keys(TEACHES))}{pick('Subject', 'subject', TEACHES[cls])}
      </section>
      {!note ? <div className="panel state blank" aria-busy={busy}><Icon size={48} strokeWidth={1.4} aria-hidden /><h2>{busy ? 'Writing the draft…' : 'No note for this lesson yet'}</h2>{busy ? <><span className="bone" style={{ width: '80%' }} /><span className="bone" style={{ width: '60%' }} /></> : <><p className="soft">Get a first draft, then change anything you like.</p><button type="button" className="btn" onClick={draft}><Sparkles size={24} aria-hidden />Draft it for me</button></>}</div> : (
        <article className="note">
          <div className="notetop"><Icon size={32} aria-hidden /><div className="grow"><h2>{subject}, {cls}</h2><p className="soft">{quarter}, Week {week}. {sizeOf(cls)} students, 60 minutes. {weekOf(quarter, week)}.</p></div><span><span className={note.saved ? 'dot' : 'dot part'} />{note.saved ? 'Saved' : 'Draft'}</span></div>
          <p className="soft">A sample AI draft. Read it and check the facts before you teach it.</p>
          <div className="notebody">{FIELDS.map(([k, label]) => <Grow key={key + k} label={label} value={note.text[k]} onChange={(v) => put({ text: { ...note.text, [k]: v }, saved: false })} />)}</div>
          <div className="btns wrap"><button type="button" className="btn" disabled={note.saved} onClick={() => { stamp(); put({ saved: true }); say('Lesson note saved') }}><Check size={24} aria-hidden />{note.saved ? 'Saved' : 'Save'}</button><button type="button" className="btn quiet" onClick={() => print()}><Printer size={24} aria-hidden />Print</button><button type="button" className="btn quiet" onClick={() => setNotes((n) => { const { [key]: _, ...rest } = n; return rest })}><RotateCcw size={24} aria-hidden />Start again</button></div>
        </article>
      )}
      {saved.length > 0 && <section><h2>Saved notes</h2><ul className="rows">{saved.map(([k]) => { const [q, w, c, s] = k.split('|'); return <li key={k}><button type="button" className="link grow" onClick={() => { move({ quarter: q, week: +w, cls: c, subject: s }); scrollTo({ top: 0 }) }}>{s}, {c}</button><span className="soft">{q}, Week {w}</span></li> })}</ul></section>}
    </>
  )
}
