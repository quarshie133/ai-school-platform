import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Phone, Search, UserPlus } from 'lucide-react'
import { Avatar, Seg, Soon } from '../components/Ui.jsx'
import { staff } from '../data.js'

const kind = (r) => (r === 'Homeroom teacher' ? 'Homeroom' : r === 'Subject teacher' ? 'Subject' : 'Office')

export default function Staff() {
  const [params] = useSearchParams()
  const [q, setQ] = useState(params.get('find') ?? '')
  useEffect(() => { if (params.get('find')) setQ(params.get('find')) }, [params])
  const [show, setShow] = useState('All')
  const flat = (s) => s.toLowerCase().replace(/\s/g, '')
  const list = staff.filter((p) => flat(p.name + p.works + p.role + p.phone).includes(flat(q)) && (show === 'All' || kind(p.role) === show))
  return (
    <>
      <header className="head"><div><p className="soft">33 of 34 here today</p><h1>Staff</h1></div><Soon className="btn"><UserPlus size={24} aria-hidden />Add staff</Soon></header>
      <section>
        <div className="tools"><label className="field grow"><span className="label">Find someone</span><span className="with lead"><Search size={20} aria-hidden /><input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Name, class or phone" /></span></label><Seg options={['All', 'Homeroom', 'Subject', 'Office']} value={show} onChange={setShow} label="Show" /></div>
        <ul className="crew">{list.map((p) => (
          <li key={p.id} data-away={p.today !== 'In' || undefined}><Avatar name={p.name} size={72} /><div>{p.name.includes('Owusu') ? <Link to="/admin/staff/owusu"><h3>{p.name}</h3></Link> : <h3>{p.name}</h3>}<p className="soft">{p.role}, {p.works}</p><p><span className={p.today === 'In' ? 'dot' : 'dot part'} />{p.today === 'In' ? 'Here' : p.today}</p></div><a className="round" href={`tel:${p.phone.replace(/ /g, '')}`} aria-label={`Call ${p.name}, ${p.phone}`}><Phone size={20} /></a></li>
        ))}</ul>
        {!list.length && <div className="state"><h2>No one matches</h2><button type="button" className="btn small" onClick={() => { setQ(''); setShow('All') }}>Clear search</button></div>}
        <p className="soft" style={{ marginTop: 24 }}>Showing {list.length} of 34</p>
      </section>
    </>
  )
}
