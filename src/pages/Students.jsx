import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Bell, IdCard, Phone, Receipt, Search, UserPlus, X } from 'lucide-react'
import { Portrait } from '../components/Portrait.jsx'
import { Avatar, Ring, Seg } from '../components/Ui.jsx'
import { Sheet } from '../components/Sheet.jsx'
import { cedis, classes, feeFor, school } from '../data.js'
import { useSchool } from '../school.js'

/** What the office needs most about a student, without leaving the list. */
function Peek({ s, onClose }) {
  const fee = feeFor(s.cls)
  const { arrivedAt } = useSchool()
  const me = `?student=${encodeURIComponent(s.name)}`
  return (
    <Sheet title={s.name} onClose={onClose}>
      <div className="who"><Portrait name={s.name} className="passport" /><div><p>{s.cls}</p><p className="label">{s.id}</p><p><span className={arrivedAt(s.name) ? 'dot' : 'dot part'} />{arrivedAt(s.name) ? `In at ${arrivedAt(s.name)}` : 'Away today'}</p></div></div>
      <div className="two rings">
        <div><Ring value={(fee - s.balance) / fee} size={128} width={16} label={`${cedis(fee - s.balance)} of ${cedis(fee)} paid`}><b>{Math.floor((1 - s.balance / fee) * 100)}%</b><small>paid</small></Ring><p>{s.balance ? `${cedis(s.balance)} left` : 'All paid'}</p></div>
        <div><Ring value={s.present / 30} size={128} width={16} label={`${s.present} of 30 days in school`}><b>{s.present}</b><small>of 30 days</small></Ring><p>In school</p></div>
      </div>
      <a className="found" href={`tel:${s.phone.replace(/ /g, '')}`}><Avatar name={s.guardian} /><div className="grow"><p>{s.guardian}</p><p className="soft">{s.phone}</p></div><Phone size={24} aria-label="Call" /></a>
      <Link className="btn quiet" to={s.balance ? '/admin/announcements?for=Fees' : '/admin/announcements'}><Bell size={24} aria-hidden />{s.balance ? 'Fee reminders' : 'Announcements'}</Link>
      {s.balance > 0 && <Link className="btn quiet" to={`/admin/fees/record${me}`}><Receipt size={24} aria-hidden />Take payment</Link>}
      <Link className="btn quiet" to={`/admin/students/card${me}`}><IdCard size={24} aria-hidden />ID card</Link>
    </Sheet>
  )
}

export default function Students() {
  const [params, setParams] = useSearchParams()
  const { students } = useSchool()
  const open = students.find((s) => s.id === params.get('open'))
  const [q, setQ] = useState('')
  const [cls, setCls] = useState('All classes')
  const [pay, setPay] = useState('All')
  const flat = (s) => s.toLowerCase().replace(/\s/g, '')
  const list = students.filter((s) => {
    const fee = feeFor(s.cls)
    const state = s.balance === 0 ? 'Paid' : s.balance === fee ? 'Not paid' : 'Part paid'
    return flat(s.name + s.id + s.phone + s.guardian).includes(flat(q)) && (cls === 'All classes' || s.cls === cls) && (pay === 'All' || pay === state)
  })
  const clear = () => { setQ(''); setCls('All classes'); setPay('All') }
  const filtered = q || cls !== 'All classes' || pay !== 'All'
  return (
    <>
      <header className="head"><div><p className="soft">{school.students} students</p><h1>Students</h1></div><Link to="/admin/admissions" className="btn"><UserPlus size={24} aria-hidden />Add student</Link></header>
      <section>
        <div className="tools">
          <label className="field grow" data-tour="search"><span className="label">Find a student</span><span className="with lead"><Search size={20} aria-hidden /><input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Name, number or phone" /></span></label>
          <label className="field"><span className="label">Class</span><select value={cls} onChange={(e) => setCls(e.target.value)}><option>All classes</option>{classes.map((c) => <option key={c.name}>{c.name}</option>)}</select></label>
          <div className="field"><span className="label">Fees</span><Seg options={['All', 'Paid', 'Part paid', 'Not paid']} value={pay} onChange={setPay} label="Fees" /></div>
        </div>
        {list.length ? (
          <div className="panel scroll"><table className="table people">
            <thead><tr><th>Student</th><th className="wide-only">Class</th><th className="wide-only">Guardian</th><th className="wide-only">Last 30 days</th><th>Fees</th></tr></thead>
            <tbody>{list.map((s) => {
              const fee = feeFor(s.cls)
              const name = s.name === 'Ama Frimpong' ? <Link to="/admin/students/ama">{s.name}</Link> : <button type="button" className="link" onClick={() => setParams({ open: s.id }, { replace: true })}>{s.name}</button>
              return (
                <tr key={s.id}>
                  <td><span className="who"><Avatar name={s.name} /><span>{name}<small className="wide-only">{s.id}</small><small className="narrow-only">{s.cls}</small></span></span></td>
                  <td className="wide-only">{s.cls}</td><td className="wide-only">{s.guardian}<small><a href={`tel:${s.phone.replace(/ /g, '')}`}>{s.phone}</a></small></td>
                  <td className="wide-only"><span className="meter" title={`${s.present} of 30 days`}><i style={{ width: `${(s.present / 30) * 100}%` }} /></span><small>{s.present} days</small></td>
                  <td><span className="meter money" title={`${cedis(fee - s.balance)} of ${cedis(fee)}`}><i style={{ width: `${(1 - s.balance / fee) * 100}%` }} /></span><small>{s.balance ? `${cedis(s.balance)} left` : 'Paid'}</small></td>
                </tr>
              )
            })}</tbody></table></div>
        ) : <div className="state"><h2>No one matches</h2><button type="button" className="btn small" onClick={clear}>Clear search</button></div>}
        <div className="head" style={{ marginTop: 24, alignItems: 'center' }}><p className="soft">{filtered ? `${list.length} found in this sample` : `Showing ${students.length} of ${school.students}`}</p>{filtered ? <button type="button" className="btn quiet small" onClick={clear}><X size={20} aria-hidden />Clear</button> : <Link to="/admin/students/states" className="soft">Loading, empty and error</Link>}</div>
      </section>
      {open && <Peek s={open} onClose={() => setParams({}, { replace: true })} />}
    </>
  )
}
