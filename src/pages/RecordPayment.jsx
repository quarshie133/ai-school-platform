import { useState } from 'react'
import { Banknote, Check, CreditCard, Landmark, Printer, Smartphone } from 'lucide-react'
import { FeeTabs } from '../components/FeeTabs.jsx'
import { Seg, useToast } from '../components/Ui.jsx'
import { cedis } from '../data.js'

// Ama's payment at 7:36 am today, before it was recorded: she owed 750.
const OWED = 750
export default function RecordPayment() {
  const say = useToast()
  const [amount, setAmount] = useState('500')
  const [by, setBy] = useState('Cash')
  const [payer, setPayer] = useState('Mrs. Akosua Frimpong')
  const [done, setDone] = useState(false)
  const n = Number(amount.replace(/,/g, '')) || 0
  const problem = n > OWED ? `Ama only owes ${cedis(OWED)}.` : n <= 0 ? 'Type an amount.' : null
  const edit = (f) => (v) => { setDone(false); f(v) }
  return (
    <>
      <header className="head"><div><p className="soft">Semester 2</p><h1>Take a payment</h1></div><FeeTabs /></header>
      <div className="cols fold">
        <form className="grow stack g24" onSubmit={(e) => { e.preventDefault(); if (!problem) { setDone(true); say('Payment recorded') } }}>
          <div className="owes"><span className="avatar tone-1" style={{ width: 56, height: 56 }} aria-hidden>AF</span><div className="grow"><h2>Ama Frimpong</h2><p className="soft">4th Grade</p></div><div className="num"><p className="label">Owes</p><h2>{cedis(OWED)}</h2></div></div>
          <div data-tour="pay" className="stack g16">
            <label className={problem ? 'field bad' : 'field'}><span className="label">Amount in GH₵</span><input className="huge" inputMode="decimal" value={amount} onChange={(e) => edit(setAmount)(e.target.value)} aria-invalid={!!problem} />{problem && <span className="why">{problem}</span>}</label>
            <div className="btns wrap">{[250, 500, 750].map((x) => <button key={x} type="button" className="btn quiet small" onClick={() => edit(setAmount)(String(x))}>{x === OWED ? 'All of it' : x}</button>)}</div>
          </div>
          <div className="field"><span className="label">Paid by</span><Seg options={['Cash', 'MoMo', 'Bank', 'Card']} icons={{ Cash: Banknote, MoMo: Smartphone, Bank: Landmark, Card: CreditCard }} value={by} onChange={edit(setBy)} label="Paid by" /></div>
          <label className="field"><span className="label">Who paid</span><input value={payer} onChange={(e) => edit(setPayer)(e.target.value)} /></label>
          <button className="btn" disabled={!!problem || done}>{done ? <><Check size={24} aria-hidden />Recorded</> : 'Record payment'}</button>
        </form>
        <section className="desk receipt"><div className="sheet stack g24" data-done={done}>
          <div><h3>American International School, Ghana</h3><p className="soft">Receipt AIS-R-0638</p></div>
          <div><p className="soft">{by}</p><h1 className="green">{cedis(problem ? 0 : n, 2)}</h1></div>
          <div className="split" role="img" aria-label={`${cedis(OWED - (problem ? 0 : n))} left`}><i style={{ flexGrow: 1550 - OWED + (problem ? 0 : n) }} /><i style={{ flexGrow: OWED - (problem ? 0 : n) }} /></div>
          <dl className="pairs"><div><dt>Student</dt><dd>Ama Frimpong, 4th Grade</dd></div><div><dt>Paid by</dt><dd>{payer || '—'}</dd></div><div><dt>Date</dt><dd>19 Feb 2027, 7:36 am</dd></div><div><dt>Left to pay</dt><dd>{cedis(OWED - (problem ? 0 : n), 2)}</dd></div></dl>
          {done && <span className="stamp" aria-hidden>Paid</span>}
          <button type="button" className="btn quiet" onClick={() => print()} disabled={!done}><Printer size={24} aria-hidden />Print</button>
        </div></section>
      </div>
    </>
  )
}
