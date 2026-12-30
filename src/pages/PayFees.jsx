import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Camera, Check, Clock, CreditCard, Landmark, Smartphone, TriangleAlert } from 'lucide-react'
import { Ring, Seg, Sim, Sms } from '../components/Ui.jsx'
import { cedis } from '../data.js'
import { FAMILY, first, useSchool } from '../school.js'
import { SamplePaper } from './Slips.jsx'

const BILLED = 3450
const ME = 'Mrs. Akosua Frimpong'
const WAYS = { MoMo: Smartphone, Card: CreditCard, Bank: Landmark }

// Shrinks a photo so it fits in the browser tab. It is never uploaded.
const shrink = (file) => new Promise((ok) => {
  const img = new Image(), url = URL.createObjectURL(file)
  img.onload = () => { const k = Math.min(1, 900 / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = img.width * k; c.height = img.height * k; c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url); ok(c.toDataURL('image/jpeg', .7)) }
  img.onerror = () => { URL.revokeObjectURL(url); ok(null) }
  img.src = url
})

export default function PayFees() {
  const [params, setParams] = useSearchParams()
  const step = params.get('step') ?? 'choose'
  const go = (s, how) => setParams(s === 'choose' ? {} : { step: s }, how)
  const { familyOwes, owes, pending, share, record, sendSlip, paid, slips } = useSchool()
  const free = familyOwes - pending // a slip still being checked is not paid twice
  const [chosen, setAmount] = useState(null)
  const amount = Math.min(chosen ?? free, free)
  const [way, setWay] = useState('MoMo')
  const [net, setNet] = useState('MTN')
  const [proof, setProof] = useState(null)
  const parts = share(amount)
  const last = paid.filter((p) => FAMILY.includes(p.name) && p.time === paid.findLast((x) => FAMILY.includes(x.name))?.time)
  const slip = slips.at(-1)

  const approve = () => { if (record(parts, way === 'Card' ? 'Card' : 'MoMo', ME)) { setAmount(null); go('paid', { replace: true }) } }

  if (step === 'waiting' && free > 0) return (
    <div className="moment"><span className="buzz">{way === 'Card' ? <CreditCard size={72} strokeWidth={1.4} aria-hidden /> : <Smartphone size={72} strokeWidth={1.4} aria-hidden />}</span><h1>{way === 'Card' ? 'Approve in your bank’s app' : 'Check your phone'}</h1><p className="soft">{way === 'Card' ? 'Your bank asks you to say yes. Never share the code it sends.' : `Type your MoMo PIN in the ${net} prompt, never here.`}</p><h2>{cedis(amount, 2)}</h2>
      <button type="button" className="btn" onClick={approve}>I approved it</button><button type="button" className="btn quiet" onClick={() => go('failed', { replace: true })}>It didn’t work</button><Sim>Simulated payment. No money moves.</Sim></div>
  )
  if (step === 'paid' && last.length) {
    const total = last.reduce((t, p) => t + p.amount, 0)
    return (
      <div className="moment"><Ring value={(BILLED - familyOwes) / BILLED} size={200} width={22} label="Payment received"><Check size={72} strokeWidth={2.4} aria-hidden /></Ring><h1>{familyOwes === 0 ? 'All paid' : 'Thank you'}</h1>
        <dl className="pairs"><div><dt>Paid by {last[0].method}</dt><dd>{cedis(total, 2)}</dd></div>{last.map((p) => <div key={p.id}><dt>{first(p.name)}, {p.id}</dt><dd>{cedis(p.amount, 2)}</dd></div>)}<div><dt>Left</dt><dd>{cedis(familyOwes, 2)}</dd></div></dl>
        <Sms>AIS: GHS {total}.00 received for {last.map((p) => first(p.name)).join(' and ')} Frimpong. {last.length > 1 ? 'Receipts' : 'Receipt'} {last.map((p) => p.id).join(' and ')}. Balance: GHS {familyOwes}.00. Thank you.</Sms>
        <Link className="btn" to="/parent">Home</Link></div>
    )
  }
  if (step === 'sent' && slip) return (
    <div className="moment"><span className="buzz"><Clock size={72} strokeWidth={1.4} aria-hidden /></span><h1>{{ waiting: 'Slip sent', paid: 'Slip confirmed', returned: 'Slip sent back' }[slip.state]}</h1><p className="soft">{{ waiting: 'Mr. Quaye in Finance checks it against the bank. Your balance changes after that.', paid: `Receipt ${slip.receipts?.join(' and ')}.`, returned: 'Finance could not match it. Please check the slip and send it again.' }[slip.state]}</p><h2>{cedis(slip.amount, 2)}</h2>
      <Link className="btn" to="/parent">Home</Link><Sim>Simulated payment</Sim></div>
  )
  if (step === 'failed' && free > 0) return (
    <div className="moment"><span className="buzz stop"><TriangleAlert size={64} strokeWidth={1.6} aria-hidden /></span><h1>Not paid</h1><p className="soft">{way === 'Card' ? 'The bank said no.' : 'There wasn’t enough money in the wallet.'} Nothing was taken.</p>
      <button type="button" className="btn" onClick={() => go('waiting', { replace: true })}>Try again</button><button type="button" className="btn quiet" onClick={() => go('choose')}>Pay less</button><Sim>Simulated payment</Sim></div>
  )
  if (free <= 0) return (
    <div className="moment">{pending > 0 ? <span className="buzz"><Clock size={72} strokeWidth={1.4} aria-hidden /></span> : <Ring value={1} size={200} width={22} label="All fees paid"><Check size={72} strokeWidth={2.4} aria-hidden /></Ring>}<h1>{pending > 0 ? 'Slip being checked' : 'All paid'}</h1><p className="soft">{pending > 0 ? `Finance is checking ${cedis(pending)}.` : 'Nothing left to pay this semester.'}</p><Link className="btn" to="/parent">Home</Link></div>
  )

  const floor = Math.min(10, free)
  return (
    <div className="paying">
      <div className="paytop" data-tour="amount"><Ring value={(BILLED - familyOwes + amount) / BILLED} size={240} width={26} label={`Paying ${cedis(amount)} of ${cedis(free)}`}><small>Pay now</small><b className="mid">{cedis(amount)}</b><small>of {free}</small></Ring>
        {free > 10 && <input type="range" min="10" max={free} step="10" value={amount} onChange={(e) => setAmount(+e.target.value)} aria-label="Amount to pay" style={{ '--at': `${((amount - floor) / (free - floor)) * 100}%` }} />}
        <div className="btns wrap">{[100, 250, free].filter((x, i) => i === 2 || x < free).map((x) => <button key={x} type="button" className="btn quiet small" aria-pressed={amount === x} onClick={() => setAmount(x)}>{x === free ? 'All' : x}</button>)}</div></div>
      <form className="stack g24" onSubmit={(e) => { e.preventDefault(); if (way !== 'Bank') go('waiting'); else if (proof) { sendSlip({ amount, ...proof }); setProof(null); setAmount(null); go('sent', { replace: true }) } }}>
      <h1>Pay fees</h1>
      {pending > 0 && <p><span className="dot part" />{cedis(pending)} more is being checked by Finance</p>}
      {slip?.state === 'returned' && <p className="low">Finance sent back your {cedis(slip.amount)} slip. Please send a clearer one.</p>}
      <div className="two kidsplit">{parts.map((p) => <div key={p.name}><small>{first(p.name)}</small><b>{p.amount}</b><small>of {owes(p.name)}</small></div>)}</div>
      <div className="field" data-tour="ways"><span className="label">Pay by</span><Seg options={Object.keys(WAYS)} icons={WAYS} value={way} onChange={setWay} label="Pay by" /></div>
      {way === 'MoMo' && <>
        <div className="field"><span className="label">MoMo network</span><Seg options={['MTN', 'Telecel', 'AT']} value={net} onChange={setNet} label="MoMo network" /></div>
        <label className="field"><span className="label">MoMo number</span><input type="tel" defaultValue="024 000 0142" autoComplete="off" /></label></>}
      {way === 'Card' && <div className="plastic" role="img" aria-label="Sample card ending 4242"><span>Sample card</span><CreditCard size={32} aria-hidden /><b>•••• •••• •••• 4242</b><span>Akosua Frimpong</span></div>}
      {way === 'Bank' && <>
        <dl className="pairs"><div><dt>Bank</dt><dd>Sample Bank</dd></div><div><dt>Account</dt><dd>000 000 0000</dd></div><div><dt>Reference</dt><dd>FRIMPONG-0142</dd></div></dl>
        <div className="field"><span className="label">Photo or PDF of the bank slip</span>
          {proof ? <div className="proof">{proof.image ? <img src={proof.image} alt="Your bank slip" /> : proof.sample ? <SamplePaper amount={amount} /> : null}<div className="head"><span className="grow">{proof.file}</span><button type="button" className="link" onClick={() => setProof(null)}>Change</button></div></div>
            : <div className="drop"><label className="btn small"><Camera size={20} aria-hidden />Add slip<input type="file" accept="image/*,.pdf" onChange={async (e) => { const f = e.target.files[0]; if (f) setProof({ file: f.name, image: f.type.startsWith('image/') ? await shrink(f) : null }) }} /></label><button type="button" className="btn quiet small" onClick={() => setProof({ file: 'Sample slip', sample: true })}>Use a sample slip</button></div>}
          <span className="label">Stays in this browser tab. It is not uploaded.</span></div></>}
      <button className="btn" disabled={way === 'Bank' && !proof}>{way === 'Bank' ? 'Send slip for' : 'Pay'} {cedis(amount)}</button>
      <Sim>Simulated payment. No money moves.</Sim></form>
    </div>
  )
}
