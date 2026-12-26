import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Check, Smartphone, TriangleAlert } from 'lucide-react'
import { Ring, Seg } from '../components/Ui.jsx'
import { CHILDREN } from '../children.js'
import { cedis } from '../data.js'

const OWED = CHILDREN.Ama.owes + CHILDREN.Kofi.owes
export default function PayFees() {
  const [params, setParams] = useSearchParams()
  const step = params.get('step') ?? 'choose'
  const go = (s) => setParams(s === 'choose' ? {} : { step: s })
  const [amount, setAmount] = useState(OWED)
  const [net, setNet] = useState('MTN')
  const ama = Math.min(amount, CHILDREN.Ama.owes), kofi = amount - ama

  if (step === 'waiting') return (
    <div className="moment"><span className="buzz"><Smartphone size={72} strokeWidth={1.4} aria-hidden /></span><h1>Check your phone</h1><p className="soft">Type your MoMo PIN in the {net} prompt, never here.</p><h2>{cedis(amount, 2)}</h2>
      <button type="button" className="btn" onClick={() => go('paid')}>I approved it</button><button type="button" className="btn quiet" onClick={() => go('failed')}>It didn’t work</button></div>
  )
  if (step === 'paid') return (
    <div className="moment"><Ring value={(3450 - OWED + amount) / 3450} size={200} width={22} label="Payment received"><Check size={72} strokeWidth={2.4} aria-hidden /></Ring><h1>{amount === OWED ? 'All paid' : 'Thank you'}</h1>
      <dl className="pairs"><div><dt>Paid</dt><dd>{cedis(amount, 2)}</dd></div>{ama > 0 && <div><dt>Ama, AIS-R-0646</dt><dd>{cedis(ama, 2)}</dd></div>}{kofi > 0 && <div><dt>Kofi, {ama ? 'AIS-R-0647' : 'AIS-R-0646'}</dt><dd>{cedis(kofi, 2)}</dd></div>}<div><dt>Left</dt><dd>{cedis(OWED - amount, 2)}</dd></div></dl>
      <Link className="btn" to="/parent">Home</Link></div>
  )
  if (step === 'failed') return (
    <div className="moment"><span className="buzz stop"><TriangleAlert size={64} strokeWidth={1.6} aria-hidden /></span><h1>Not paid</h1><p className="soft">There wasn’t enough money in the wallet. Nothing was taken.</p>
      <button type="button" className="btn" onClick={() => go('waiting')}>Try again</button><button type="button" className="btn quiet" onClick={() => go('choose')}>Pay less</button></div>
  )
  return (
    <>
      <div className="paytop" data-tour="amount"><Ring value={(3450 - OWED + amount) / 3450} size={240} width={26} label={`Paying ${cedis(amount)} of ${cedis(OWED)}`}><small>Pay now</small><b className="mid">{cedis(amount)}</b><small>of {OWED}</small></Ring>
        <input type="range" min="10" max={OWED} step="10" value={amount} onChange={(e) => setAmount(+e.target.value)} aria-label="Amount to pay" style={{ '--at': `${((amount - 10) / (OWED - 10)) * 100}%` }} />
        <div className="btns wrap">{[100, 250, OWED].map((x) => <button key={x} type="button" className="btn quiet small" aria-pressed={amount === x} onClick={() => setAmount(x)}>{x === OWED ? 'All' : x}</button>)}</div></div>
      <div className="two kidsplit"><div><small>Ama</small><b>{ama}</b></div><div><small>Kofi</small><b>{kofi}</b></div></div>
      <div className="field"><span className="label">MoMo network</span><Seg options={['MTN', 'Telecel', 'AT']} value={net} onChange={setNet} label="MoMo network" /></div>
      <label className="field"><span className="label">MoMo number</span><input type="tel" defaultValue="024 000 0142" autoComplete="off" /></label>
      <button type="button" className="btn" onClick={() => go('waiting')}>Pay {cedis(amount)}</button>
    </>
  )
}
