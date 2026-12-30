import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Ban, IdCard as CardIcon, Printer } from 'lucide-react'
import { IdCard } from '../components/IdCard.jsx'
import { useToast } from '../components/Ui.jsx'
import { students } from '../data.js'
import { first, useCards, useSchool } from '../school.js'

const Picture = () => <p className="soft">The picture is a drawing. The school’s own photo goes here.</p>

export function Cards() {
  const [params, setParams] = useSearchParams()
  const s = students.find((x) => x.name === params.get('student')) ?? students.find((x) => x.name === 'Ama Frimpong')
  const { card, stop, renew } = useCards()
  const { arrivedAt } = useSchool()
  const say = useToast()
  const [sure, setSure] = useState(false)
  const c = card(s)
  return (
    <>
      <header className="head"><div><Link to="/admin/students" className="soft">All students</Link><h1>Student ID card</h1></div><label className="field"><span className="label">Student</span><select value={s.name} onChange={(e) => { setSure(false); setParams({ student: e.target.value }, { replace: true }) }}>{students.map((x) => <option key={x.id}>{x.name}</option>)}</select></label></header>
      <div className="cols fold cardpage">
        <section className="desk grow printme"><IdCard s={s} /></section>
        <div className="stack g24 cardside">
          <div><h2>{c.stopped ? 'This card is stopped' : 'This card works'}</h2><p className="soft">{c.stopped ? 'The gate refuses it.' : arrivedAt(s.name) ? `Used at the gate today, ${arrivedAt(s.name)}` : 'Not used today'}</p></div>
          {c.stopped ? <button type="button" className="btn" onClick={() => { renew(s); say('New card ready to print') }}><CardIcon size={24} aria-hidden />Make a new card</button> : <>
            <button type="button" className="btn" onClick={() => print()}><Printer size={24} aria-hidden />Print card</button>
            {sure ? <div className="sure"><p>Stop {first(s.name)}’s card? The gate will refuse it at once.</p><div className="btns"><button type="button" className="btn small stopit" onClick={() => { stop(s); setSure(false); say('Card stopped') }}>Stop it</button><button type="button" className="btn quiet small" onClick={() => setSure(false)}>Keep it</button></div></div>
              : <button type="button" className="btn quiet" onClick={() => setSure(true)}><Ban size={24} aria-hidden />Lost? Stop this card</button>}</>}
          <Picture />
        </div>
      </div>
    </>
  )
}

export function MyCard() {
  const s = students.find((x) => x.name === 'Kofi Frimpong')
  const { stopped } = useCards().card(s)
  const { arrivedAt } = useSchool()
  return (
    <>
      <h1>My card</h1>
      <section className="desk printme"><IdCard s={s} /></section>
      <div className="stack g16"><h2>{stopped ? 'This card is stopped' : 'Show this at the gate'}</h2><p>{stopped ? 'Go to the office for a new one.' : arrivedAt(s.name) ? `You came in at ${arrivedAt(s.name)}.` : 'You are not checked in yet.'}</p><Picture /></div>
    </>
  )
}
