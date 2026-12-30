import { Portrait } from './Portrait.jsx'
import { Qr } from './Qr.jsx'
import { useCards } from '../school.js'

export function IdCard({ s }) {
  const { number, code, stopped } = useCards().card(s)
  return (
    <div className="idwrap"><div className="idcard" data-stopped={stopped || undefined}>
      <p className="idtop">American International School, Ghana</p>
      <Portrait name={s.name} />
      <div className="idtext"><h2>{s.name}</h2><p>{s.cls}</p><dl><div><dt>Admission no.</dt><dd>{s.id}</dd></div><div><dt>Card no.</dt><dd>{number}</dd></div><div><dt>Valid until</dt><dd>July 2027</dd></div></dl></div>
      <Qr code={code} />
      {stopped && <b className="idstop">Stopped</b>}
    </div></div>
  )
}
