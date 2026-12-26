import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import { Soon } from '../components/Ui.jsx'

export default function Login() {
  const go = useNavigate()
  const [show, setShow] = useState(false)
  return (
    <>
      <div className="screen-label"><span><Link to="/" className="switch"><b>Admin</b></Link>Login</span><span>Concept design</span></div>
      <main className="login">
        <section className="hero-photo"><img src="/photos/building.webp" alt="The AIS building in East Legon" /><h1>Good morning.</h1></section>
        <form autoComplete="off" onSubmit={(e) => { e.preventDefault(); go('/admin') }}>
          <h1>Sign in</h1>
          <p className="soft">This is a demo. Press Sign in, and don’t type a real password.</p>
          <label className="field"><span className="label">Phone number</span><input type="tel" defaultValue="024 000 0108" autoComplete="off" /></label>
          <label className="field"><span className="label">Password</span><span className="with"><input type={show ? 'text' : 'password'} defaultValue="sample-only" autoComplete="off" /><button type="button" className="round" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}>{show ? <EyeOff size={20} /> : <Eye size={20} />}</button></span></label>
          <button className="btn">Sign in</button>
          <Soon className="link soft">I forgot my password</Soon>
        </form>
      </main>
    </>
  )
}
