import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Banknote, CreditCard, Landmark, Printer, Smartphone } from 'lucide-react'
import { FeeTabs, useFees } from '../components/FeeTabs.jsx'
import { Avatar, Seg, Sim, Sms, useToast } from '../components/Ui.jsx'
import { cedis } from '../data.js'
import { useSchool } from '../school.js'

export default function RecordPayment() {
  const say = useToast()
  const { me } = useFees()
  const { accounts, record, paid } = useSchool()
  const [params, setParams] = useSearchParams()
  const [done, setDone] = useState(null) // the saved payment
  const [amount, setAmount] = useState(null)
  const [by, setBy] = useState('Cash')
  const [payer, setPayer] = useState(null)
  const list = accounts.filter((a) => a.balance > 0 || a.name === done?.name || a.name === params.get('student')).sort((a, b) => a.name.localeCompare(b.name))
  const s = accounts.find((a) => a.name === params.get('student')) ?? accounts.find((a) => a.name === 'Ama Frimpong')
  const owed = done ? done.left + done.amount : s.balance
  const typed = done ? String(done.amount) : amount ?? String(s.balance)
  const n = /^\d+$/.test(typed.replace(/,/g, '')) ? Number(typed.replace(/,/g, '')) : 0
  const problem = done ? null : owed === 0 ? `${s.name} has paid everything.` : n > owed ? `${s.name.split(' ')[0]} only owes ${cedis(owed)}.` : n <= 0 ? 'Type an amount in whole cedis.' : null
  const who = payer ?? s.guardian ?? ''
  const real = problem ? 0 : n
  const again = () => { setDone(null); setAmount(null) }
  const pick = (name) => { again(); setPayer(null); setParams({ student: name }, { replace: true }) }
  const next = done?.id ?? 'AIS-R-' + String(646 + paid.length).padStart(4, '0')
  return (
    <>
      <header className="head"><div><p className="soft">Semester 2</p><h1>Take a payment</h1></div><FeeTabs /></header>
      <div className="cols fold">
        <form className="grow stack g24" onSubmit={(e) => { e.preventDefault(); if (problem || done) return; const r = record([{ name: s.name, amount: n }], by, who || me); if (r) { setDone(r[0]); say('Recorded. Every balance has changed.') } }}>
          <div className="owes"><Avatar name={s.name} size={56} /><div className="grow"><label className="pickone"><span className="label">Student</span><select value={s.name} onChange={(e) => pick(e.target.value)}>{list.map((a) => <option key={a.name}>{a.name}</option>)}{!list.includes(s) && <option>{s.name}</option>}</select></label><p className="soft">{s.cls}</p></div><div className="num"><p className="label">Owes</p><h2>{cedis(s.balance)}</h2></div></div>
          <div data-tour="pay" className="stack g16">
            <label className={problem ? 'field bad' : 'field'}><span className="label">Amount in GH₵</span><input className="huge" inputMode="numeric" disabled={!!done} value={typed} onChange={(e) => setAmount(e.target.value)} aria-invalid={!!problem} />{problem && <span className="why">{problem}</span>}</label>
            {!done && owed > 0 && <div className="btns wrap">{[50, 100, 200, 500].filter((x) => x < owed).slice(-3).map((x) => <button key={x} type="button" className="btn quiet small" onClick={() => setAmount(String(x))}>{x}</button>)}<button type="button" className="btn quiet small" onClick={() => setAmount(String(owed))}>All of it</button></div>}
          </div>
          <fieldset disabled={!!done} className="plain stack g24">
            <div className="field"><span className="label">Paid by</span><Seg options={['Cash', 'MoMo', 'Bank', 'Card']} icons={{ Cash: Banknote, MoMo: Smartphone, Bank: Landmark, Card: CreditCard }} value={done?.method ?? by} onChange={setBy} label="Paid by" /></div>
            <label className="field"><span className="label">Who paid</span><input value={done?.by ?? who} onChange={(e) => setPayer(e.target.value)} placeholder="Name on the receipt" /></label>
          </fieldset>
          {done ? <button key="again" type="button" className="btn" onClick={again}>Take another payment</button> : <button key="save" className="btn" disabled={!!problem}>Record payment</button>}
        </form>
        <section className="desk receipt"><div className="sheet stack g24" data-done={!!done}>
          <div><h3>American International School, Ghana</h3><p className="soft">Receipt {next}</p></div>
          <div><p className="soft">{done?.method ?? by}</p><h1 className="green">{cedis(real, 2)}</h1></div>
          <div className="split" role="img" aria-label={`${cedis(owed - real)} left`}><i style={{ flexGrow: s.billed - owed + real }} /><i style={{ flexGrow: owed - real }} /></div>
          <dl className="pairs"><div><dt>Student</dt><dd>{s.name}, {s.cls}</dd></div><div><dt>Paid by</dt><dd>{done?.by ?? (who || '—')}</dd></div><div><dt>Received by</dt><dd>{me}</dd></div><div><dt>Date</dt><dd>19 Feb 2027{done && `, ${done.time}`}</dd></div><div><dt>Left to pay</dt><dd>{cedis(owed - real, 2)}</dd></div></dl>
          {done && <span className="stamp" aria-hidden>Paid</span>}
          <Sim>Simulated payment</Sim>
          <button type="button" className="btn quiet" onClick={() => print()} disabled={!done}><Printer size={24} aria-hidden />Print</button>
        </div>
          {done && <Sms to={s.guardian ?? 'the guardian'}>AIS: GHS {done.amount.toLocaleString('en-GB')}.00 received for {s.name} ({s.cls}). Receipt {done.id}. Balance: GHS {done.left.toLocaleString('en-GB')}.00. Thank you.</Sms>}
        </section>
      </div>
    </>
  )
}
