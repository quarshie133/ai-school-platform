import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Flag, PenLine, School, Send, UserCog, Users, Wallet } from 'lucide-react'
import { Seg, Sim, useToast } from '../components/Ui.jsx'
import { stamp } from '../clock.js'
import { sms } from '../data.js'

const READY = {
  'PTO meeting': [Users, 'AIS: PTO meeting on Saturday 20 March 2027 at 9:00 am at school. We will discuss plans for Quarter 4. Please attend.'],
  'Ghana Day': [Flag, 'AIS: We celebrate Ghana Day on Friday 5 March. Students may wear traditional dress. School is closed on Monday 8 March.'],
  'IB assessments': [PenLine, 'AIS: IB midsemester assessments for 11th and 12th Grade run from 1 to 11 March.'],
  Fees: [Wallet, 'AIS: Please clear all balances by Friday 19 March. Thank you.'],
}
const TO = { Everyone: 298, '11th and 12th': 34, Staff: 34 }

export default function Announcements() {
  const say = useToast()
  const [params] = useSearchParams()
  const first = params.get('for') in READY ? params.get('for') : 'PTO meeting'
  const [pick, setPick] = useState(first)
  const [text, setText] = useState(READY[first][1])
  const [to, setTo] = useState('Everyone')
  const parts = Math.max(1, Math.ceil(text.length / 160))
  return (
    <>
      <header className="head"><h1>Tell parents</h1><Sim>Simulated SMS</Sim></header>
      <div className="cols fold">
        <form className="grow stack g32" onSubmit={(e) => { e.preventDefault(); stamp(); say(`Simulated. This would go to ${TO[to]} people.`) }}>
          <div className="ready" role="group" aria-label="Start from">{Object.entries(READY).map(([k, [I, t]]) => <button key={k} type="button" aria-pressed={pick === k} onClick={() => { setPick(k); setText(t) }}><I size={28} aria-hidden />{k}</button>)}</div>
          <label className="field" data-tour="message"><span className="label">Message</span><textarea value={text} onChange={(e) => { setText(e.target.value); setPick(null) }} /><span className="label">{text.length} letters, {parts} SMS each</span></label>
          <div className="field"><span className="label">Send to</span><Seg options={Object.keys(TO)} icons={{ Everyone: Users, '11th and 12th': School, Staff: UserCog }} value={to} onChange={setTo} label="Send to" /></div>
          <button className="btn" disabled={!text.trim()}><Send size={24} aria-hidden />Send to {TO[to]}</button>
        </form>
        <aside className="handset" aria-label="How it looks on a phone"><p className="label">AIS</p><div className="bubble">{text || '…'}</div><p className="label">Now</p></aside>
      </div>
      <section><h2>Sent this week</h2><ul className="sent">{sms.map(([when, title, who, n, got]) => (
        <li key={title}><div><p>{title}</p><p className="label">{who}, {when}</p></div><span className="split" role="img" aria-label={`${got} of ${n} delivered`}><i style={{ flexGrow: got }} />{n > got && <i style={{ flexGrow: n - got, minWidth: 8 }} />}</span><span className="num">{got} of {n}</span></li>
      ))}</ul></section>
    </>
  )
}
