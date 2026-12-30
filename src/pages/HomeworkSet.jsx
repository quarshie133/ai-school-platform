import { useState } from 'react'
import { FileText, Pencil, Plus, Trash2, X } from 'lucide-react'
import { Sheet } from '../components/Sheet.jsx'
import { useToast } from '../components/Ui.jsx'
import { dueDay, dueText, useSetWork } from '../homework.js'
import { sizeOf, TEACHES } from '../notes.js'
import { SUBJECT } from '../subjects.js'

const TODAY = '2027-02-19'
const BLANK = { cls: '4th Grade', subject: 'English Language Arts', title: '', text: '', due: '2027-02-22', file: '' }

function Form({ start, onSave, onClose }) {
  const [x, setX] = useState(start)
  const put = (k) => (e) => setX((o) => ({ ...o, [k]: e.target.value }))
  const early = !!x.due && x.due < TODAY
  const ready = x.title.trim() && x.due && !early
  return (
    <Sheet title={start.id ? 'Edit homework' : 'Set homework'} onClose={onClose}>
      <form className="stack g24" onSubmit={(e) => { e.preventDefault(); if (ready) onSave({ cls: x.cls, subject: x.subject, title: x.title.trim(), text: x.text.trim(), due: x.due, file: x.file }) }}>
        <label className="field"><span className="label">Class</span><select value={x.cls} onChange={(e) => { const cls = e.target.value; setX((o) => ({ ...o, cls, subject: TEACHES[cls].includes(o.subject) ? o.subject : TEACHES[cls][0] })) }}>{Object.keys(TEACHES).map((c) => <option key={c}>{c}</option>)}</select></label>
        <label className="field"><span className="label">Subject</span><select value={x.subject} onChange={put('subject')}>{TEACHES[x.cls].map((s) => <option key={s}>{s}</option>)}</select></label>
        <label className="field"><span className="label">Title</span><input data-first value={x.title} onChange={put('title')} maxLength={80} placeholder="Practice the 6 times table" autoComplete="off" /></label>
        <label className="field"><span className="label">Instructions, if any</span><textarea rows={3} value={x.text} onChange={put('text')} /></label>
        <label className={early ? 'field bad' : 'field'}><span className="label">Due date</span><input type="date" value={x.due} min={TODAY} onChange={put('due')} aria-invalid={early} />{early && <span className="why">Pick today or a later day.</span>}</label>
        <div className="field"><span className="label">File, if any</span>{x.file
          ? <div className="filechip"><FileText size={24} aria-hidden /><span className="grow">{x.file}<small>Sample only</small></span><button type="button" className="round" aria-label="Remove the file" onClick={() => setX((o) => ({ ...o, file: '' }))}><X size={20} /></button></div>
          : <button type="button" className="btn quiet small" onClick={() => setX((o) => ({ ...o, file: 'Worksheet.pdf' }))}><FileText size={20} aria-hidden />Add a sample file</button>}</div>
        <button className="btn" disabled={!ready}>{start.id ? 'Save changes' : 'Set homework'}</button>
      </form>
    </Sheet>
  )
}

export default function HomeworkSet() {
  const say = useToast()
  const { work, add, edit, remove } = useSetWork()
  const [open, setOpen] = useState(null) // the homework in the form
  const [drop, setDrop] = useState(null) // the one about to be deleted
  const save = (x) => { if (open.id) edit(open.id, x); else add(x); setOpen(null); say(open.id ? 'Homework changed' : `Set for ${x.cls}`) }
  return (
    <>
      <header className="head"><div><p className="soft">{work.length} set now</p><h1>Homework</h1></div><button type="button" className="btn" onClick={() => setOpen(BLANK)}><Plus size={24} aria-hidden />Set homework</button></header>
      <section data-tour="homework">{work.length ? <ul className="setwork">{work.map((w) => {
        const I = SUBJECT[w.subject], size = sizeOf(w.cls)
        return (
          <li key={w.id}><span className="hit-icon"><I size={24} aria-hidden /></span>
            <div className="what"><h3>{w.title}</h3><p className="label">{w.cls}, {w.subject}</p>{w.text && <p className="soft">{w.text}</p>}{w.file && <p className="label"><FileText size={16} aria-hidden /> {w.file}, sample</p>}</div>
            <p className="by">Due {dueDay(dueText(w.due))}</p>
            <div className="in"><p><b>{w.done}</b> of {size} handed in</p><span className="split" aria-hidden><i style={{ flexGrow: w.done }} /><i style={{ flexGrow: size - w.done }} /></span></div>
            <div className="btns"><button type="button" className="round" aria-label={`Edit ${w.title}`} onClick={() => setOpen(w)}><Pencil size={20} /></button><button type="button" className="round" aria-label={`Delete ${w.title}`} onClick={() => setDrop(w)}><Trash2 size={20} /></button></div></li>
        )
      })}</ul> : <p className="soft">No homework set.</p>}</section>
      {open && <Form start={open} onSave={save} onClose={() => setOpen(null)} />}
      {drop && <Sheet title="Delete homework?" onClose={() => setDrop(null)}><p>{drop.title}. {drop.cls} parents will no longer see it.</p><button type="button" className="btn" onClick={() => { remove(drop.id); setDrop(null); say('Homework deleted') }}>Delete</button><button type="button" className="btn quiet" data-first onClick={() => setDrop(null)}>Keep it</button></Sheet>}
    </>
  )
}
