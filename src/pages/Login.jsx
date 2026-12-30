import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowRight, Backpack, BookOpen, Eye, EyeOff, ScanLine, School, Users, Wallet } from 'lucide-react'
import { Avatar, Seg, Soon } from '../components/Ui.jsx'

// Who the demo signs in as. Names and phone numbers match docs/sample-data.md.
const PEOPLE = {
  Admin: { to: '/admin', name: 'Mr. Samuel Nii Laryea', hello: 'Mr. Laryea', job: 'Head of School', phone: '024 000 0108' },
  Finance: { to: '/finance', name: 'Mr. Daniel Tetteh Quaye', hello: 'Mr. Quaye', job: 'Head of Finance', phone: '055 000 0112' },
  Teacher: { to: '/teacher', name: 'Ms. Abena Serwaa Owusu', hello: 'Ms. Owusu', job: 'Homeroom teacher, 4th Grade', phone: '024 000 0121' },
  Parent: { to: '/parent', name: 'Mrs. Akosua Frimpong', hello: 'Mrs. Frimpong', job: 'Ama and Kofi’s mother', phone: '024 000 0142' },
  Student: { to: '/student', name: 'Kofi Frimpong', hello: 'Kofi', job: '8th Grade', number: 'AIS/2017/0082' },
  Gate: { to: '/gate', name: 'Mr. Alhassan Yakubu', hello: 'Mr. Yakubu', job: 'Gate and security', phone: '055 000 0166' },
}
const ICONS = { Finance: Wallet, Gate: ScanLine, Teacher: Backpack, Admin: School, Parent: Users, Student: BookOpen }

export default function Login() {
  const go = useNavigate()
  const [params, setParams] = useSearchParams()
  const [show, setShow] = useState(false)
  const role = Object.keys(PEOPLE).find((r) => r.toLowerCase() === params.get('role')) ?? 'Admin'
  const me = PEOPLE[role]
  return (
    <>
      <main className="login">
        <img className="backdrop" src="/photos/building.webp" alt="The AIS building in East Legon" />
        <div className="greet" aria-live="polite"><p>American International School, Ghana</p><h1>Good morning,<br /><b>{me.hello}</b></h1></div>
        <form autoComplete="off" onSubmit={(e) => { e.preventDefault(); go(me.to) }}>
          <h2>Sign in</h2>
          <div className="roles"><Seg options={Object.keys(PEOPLE)} icons={ICONS} value={role} onChange={(r) => setParams({ role: r.toLowerCase() }, { replace: true })} label="Sign in as" /></div>
          <div className="who"><Avatar name={me.name} size={56} /><div><p>{me.name}</p><p className="label">{me.job}</p></div></div>
          <label className="field"><span className="label">{me.phone ? 'Phone number' : 'Admission number'}</span><input key={role} type={me.phone ? 'tel' : 'text'} defaultValue={me.phone ?? me.number} autoComplete="off" /></label>
          <label className="field"><span className="label">Password</span><span className="with"><input type={show ? 'text' : 'password'} defaultValue="sample-only" autoComplete="off" /><button type="button" className="round" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}>{show ? <EyeOff size={20} /> : <Eye size={20} />}</button></span></label>
          <button className="btn">Sign in<ArrowRight size={24} aria-hidden /></button>
          <p className="label">A demo, already filled in. Don’t type a real password.</p>
          <Soon className="link soft">I forgot my password</Soon>
        </form>
      </main>
    </>
  )
}
