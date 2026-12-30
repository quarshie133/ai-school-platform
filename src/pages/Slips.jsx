import { useState } from 'react'
import { Check, FileText, Undo2 } from 'lucide-react'
import { Sim, useToast } from '../components/Ui.jsx'
import { cedis } from '../data.js'
import { first, useSchool } from '../school.js'

const WORD = { waiting: 'Waiting for you', paid: 'Confirmed', returned: 'Sent back' }

/** Bank transfers count only once Finance has matched the slip. */
export default function Slips() {
  const { slips, share, familyOwes, confirmSlip, returnSlip } = useSchool()
  const say = useToast()
  const [picked, setPicked] = useState(null)
  const s = slips.find((x) => x.id === picked) ?? slips.find((x) => x.state === 'waiting') ?? slips.at(-1)
  if (!s) return <><header className="head"><h1>Bank slips</h1><Sim>Simulated payments</Sim></header><div className="panel state"><FileText size={40} aria-hidden /><h2>No slips to check</h2><p className="soft">When a parent pays by bank and sends a photo of the slip, it lands here.</p></div></>
  const tooMuch = s.state === 'waiting' && s.amount > familyOwes
  const parts = share(s.amount).filter((p) => p.amount > 0)
  return (
    <>
      <header className="head"><div><p className="soft">{slips.filter((x) => x.state === 'waiting').length} waiting</p><h1>Bank slips</h1></div><Sim>Simulated payments</Sim></header>
      {slips.length > 1 && <div className="legend" role="group" aria-label="Slips">{slips.map((x) => <button key={x.id} type="button" aria-pressed={x.id === s.id} onClick={() => setPicked(x.id)}>{cedis(x.amount)}<small>{WORD[x.state]}</small></button>)}</div>}
      <div className="slip">
        <div className="desk">{s.image ? <img src={s.image} alt={`Bank slip sent by Mrs. Akosua Frimpong, ${s.file}`} /> : s.sample ? <SamplePaper amount={s.amount} /> : <div className="paper"><FileText size={48} aria-hidden /><p>{s.file}</p></div>}</div>
        <div className="stack g24">
          <div><p className="soft">Mrs. Akosua Frimpong</p><h1 className="green">{cedis(s.amount, 2)}</h1><p><span className={s.state === 'paid' ? 'dot' : 'dot part'} />{WORD[s.state]}</p></div>
          <dl className="pairs"><div><dt>Reference</dt><dd>FRIMPONG-0142</dd></div>
            {s.state === 'waiting' && !tooMuch && parts.map((p) => <div key={p.name}><dt>For {first(p.name)}</dt><dd>{cedis(p.amount, 2)}</dd></div>)}
            {s.state === 'paid' && <div><dt>Receipt</dt><dd>{s.receipts.join(' and ')}</dd></div>}
            <div><dt>Family owes now</dt><dd>{cedis(familyOwes, 2)}</dd></div></dl>
          {tooMuch && <p className="low">This is more than the family still owes. Send it back.</p>}
          {s.state === 'waiting' && <><button type="button" className="btn" disabled={tooMuch} onClick={() => { setPicked(s.id); if (confirmSlip(s)) say('Confirmed. The balance has changed.') }}><Check size={24} aria-hidden />The money is in</button>
            <button type="button" className="btn quiet" onClick={() => { setPicked(s.id); returnSlip(s); say('Sent back to the parent') }}><Undo2 size={24} aria-hidden />Send back</button></>}
        </div>
      </div>
    </>
  )
}
export const SamplePaper = ({ amount }) => (
  <div className="paper sample"><p className="label">Sample Bank</p><h3>Deposit slip</h3><dl className="pairs"><div><dt>To</dt><dd>AIS school fees</dd></div><div><dt>Reference</dt><dd>FRIMPONG-0142</dd></div><div><dt>Date</dt><dd>19 Feb 2027</dd></div><div><dt>Amount</dt><dd>{cedis(amount, 2)}</dd></div></dl><b className="specimen">Sample</b></div>
)
