import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, UserPlus, X } from 'lucide-react'
import { Avatar, Seg, Soon } from '../components/Ui.jsx'
import { cedis, classes, feeFor, school, students } from '../data.js'

export default function Students() {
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
            <thead><tr><th>Student</th><th>Class</th><th>Guardian</th><th>Last 30 days</th><th>Fees</th></tr></thead>
            <tbody>{list.map((s) => {
              const fee = feeFor(s.cls)
              const name = s.name === 'Ama Frimpong' ? <Link to="/admin/students/ama">{s.name}</Link> : <Soon>{s.name}</Soon>
              return (
                <tr key={s.id}>
                  <td><span className="who"><Avatar name={s.name} /><span>{name}<small>{s.id}</small></span></span></td>
                  <td>{s.cls}</td><td>{s.guardian}<small><a href={`tel:${s.phone.replace(/ /g, '')}`}>{s.phone}</a></small></td>
                  <td><span className="meter" title={`${s.present} of 30 days`}><i style={{ width: `${(s.present / 30) * 100}%` }} /></span><small>{s.present} days</small></td>
                  <td><span className="meter money" title={`${cedis(fee - s.balance)} of ${cedis(fee)}`}><i style={{ width: `${(1 - s.balance / fee) * 100}%` }} /></span><small>{s.balance ? `${cedis(s.balance)} left` : 'Paid'}</small></td>
                </tr>
              )
            })}</tbody></table></div>
        ) : <div className="state"><h2>No one matches</h2><button type="button" className="btn small" onClick={clear}>Clear search</button></div>}
        <div className="head" style={{ marginTop: 24, alignItems: 'center' }}><p className="soft">{filtered ? `${list.length} found in this sample` : `Showing ${students.length} of ${school.students}`}</p>{filtered ? <button type="button" className="btn quiet small" onClick={clear}><X size={20} aria-hidden />Clear</button> : <Link to="/admin/students/states" className="soft">Loading, empty and error</Link>}</div>
      </section>
    </>
  )
}
