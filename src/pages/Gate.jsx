import { useState } from 'react'
import { Ban, Check, CloudOff, RotateCcw, ScanLine, Wifi, WifiOff } from 'lucide-react'
import { Portrait } from '../components/Portrait.jsx'
import { Qr } from '../components/Qr.jsx'
import { Sim, Sms, useToast } from '../components/Ui.jsx'
import { students } from '../data.js'
import { FAMILY, first, gateText, useCards, useGate, useSchool } from '../school.js'

export default function Gate() {
  const say = useToast()
  const { online, queue, checkIn, setOnline, replay } = useGate()
  const { school, isIn, arrivedAt, gone } = useSchool()
  const { card, read } = useCards()
  const [seen, setSeen] = useState(null) // { s, state: in | wait | already | stopped, time }
  const [held, setHeld] = useState(null)
  const [typed, setTyped] = useState('')
  const [bad, setBad] = useState(false)

  const queued = (s) => queue.find((x) => x.name === s.name)
  const enter = (s, byHand) => {
    const one = checkIn(s.name, byHand)
    setSeen(one ? { s, time: one.time, state: online ? 'in' : 'wait' } : { s, time: queued(s)?.time ?? arrivedAt(s.name), state: queued(s) ? 'wait' : 'already' })
  }
  const scan = (code) => {
    const hit = read(code)
    setBad(!hit)
    if (!hit) return
    setHeld(hit.s); setTyped('')
    if (hit.good) enter(hit.s); else setSeen({ s: hit.s, state: 'stopped' })
  }
  const flip = () => {
    if (!online && queue.length) { say(`${queue.length} check-in${queue.length > 1 ? 's' : ''} sent`); setSeen((x) => x?.state === 'wait' ? { ...x, state: 'in' } : x) }
    setOnline(!online)
  }
  const waiting = students.filter((s) => !isIn(s.name) && !queued(s))
  const others = students.filter((s) => !waiting.includes(s))
  const guardian = seen && seen.s.guardian
  return (
    <>
      <header className="gatehead"><div className="grow"><p className="soft">Friday 19 February</p><h1 aria-live="polite"><b>{school.present}</b> in school</h1></div>
        <button type="button" className="net" data-tour="net" data-off={!online || undefined} aria-pressed={!online} onClick={flip}>{online ? <Wifi size={24} aria-hidden /> : <WifiOff size={24} aria-hidden />}<span>{online ? 'Online' : 'Offline'}<small>{online ? 'Tap to try offline' : `${queue.length} waiting to send`}</small></span></button></header>
      <div className="gatework">
        <section className="scanner" data-tour="scan">
          <div className="lens">{held ? <div className="heldcard" key={held.id + card(held).code}><Qr code={card(held).code} /><span>{card(held).number}</span></div> : <p><ScanLine size={56} strokeWidth={1.4} aria-hidden />Hold a card here</p>}<i /><i /><i /><i /></div>
          <Sim>Simulated scanner</Sim>
          <h2>{waiting.length ? 'At the gate' : 'Everyone here is in'}</h2>
          <div className="holders">{[...waiting, ...others].slice(0, 12).map((s) => <button key={s.id} type="button" onClick={() => scan(card(s).code)} data-in={!waiting.includes(s) || undefined} aria-label={`Scan ${s.name}’s card`}><Portrait name={s.name} />{!waiting.includes(s) && <i><Check size={14} strokeWidth={3} aria-hidden /></i>}<span>{first(s.name)}</span></button>)}</div>
          <form className="typed" onSubmit={(e) => { e.preventDefault(); scan(typed) }}><label className={bad ? 'field bad grow' : 'field grow'}><span className="label">Or type the card number</span><input value={typed} onChange={(e) => { setTyped(e.target.value); setBad(false) }} placeholder="AIS-27-0147" autoComplete="off" />{bad && <span className="why">No card has this number.</span>}</label><button className="btn quiet" disabled={!typed.trim()}>Check</button></form>
          {!FAMILY.every((n) => gone.includes(n)) && <button type="button" className="btn quiet small" data-tour="replay" onClick={() => { replay(); setSeen(null); setHeld(null) }}><RotateCcw size={20} aria-hidden />Replay 7:08 am, before Ama and Kofi arrive</button>}
        </section>
        <section className="result" aria-live="assertive" data-state={seen?.state}>
          {!seen ? <p className="soft">The student’s picture shows here.</p> : <>
            <Portrait name={seen.s.name} className="bigface" />
            <div className="verdict"><span className="mark">{seen.state === 'stopped' ? <Ban size={36} aria-hidden /> : seen.state === 'wait' ? <CloudOff size={36} aria-hidden /> : <Check size={36} strokeWidth={3} aria-hidden />}</span>
              <div><h1>{seen.s.name}</h1><p>{seen.s.cls}</p><h2>{{ in: `In at ${seen.time}`, wait: `Saved at ${seen.time}, waiting to send`, already: seen.time ? `Already in, ${seen.time}` : 'Already in', stopped: 'This card was stopped' }[seen.state]}</h2></div></div>
            {seen.state === 'in' && <Sms to={guardian}>{gateText(seen.s.name, seen.time)}</Sms>}
            {seen.state === 'wait' && <p className="soft">The SMS to {guardian} goes out when the tablet is back online.</p>}
            {seen.state === 'stopped' && <><p className="soft">Take the card and send the student to the office for a new one.</p>{!isIn(seen.s.name) && !queued(seen.s) && <button type="button" className="btn" onClick={() => enter(seen.s, true)}>Check in without the card</button>}</>}
          </>}
        </section>
      </div>
    </>
  )
}
