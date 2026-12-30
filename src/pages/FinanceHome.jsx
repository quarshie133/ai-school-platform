import { Link } from 'react-router-dom'
import { ChevronRight, FileCheck, Receipt } from 'lucide-react'
import { METHOD, Money } from '../components/Money.jsx'
import { Ring, Sim } from '../components/Ui.jsx'
import { cedis } from '../data.js'
import { useSchool } from '../school.js'

export default function FinanceHome() {
  const { today, payments, waiting, pending, school } = useSchool()
  const share = school.collected / school.billed
  return (
    <>
      <header className="hero till">
        <div><p>Friday 19 February</p><h1><b>{cedis(today)}</b> today</h1>
          <div className="btns"><Link className="btn yellow" to="/finance/record"><Receipt size={24} aria-hidden />Take payment</Link><Link className="btn cream" to="/finance/slips"><FileCheck size={24} aria-hidden />Bank slips{waiting.length > 0 && <i className="badge">{waiting.length}</i>}</Link></div></div>
        <img src="/photos/drawing.webp" alt="A hand with a pencil, working on paper" />
        <span className="disc"><Ring value={share} size={176} width={20} label={`${(share * 100).toFixed(1)}% of Semester 2 fees collected`}><b>{(share * 100).toFixed(1)}%</b><small>collected</small></Ring></span>
      </header>
      {waiting.length > 0 && <Link className="found" to="/finance/slips"><span className="tour-icon"><FileCheck size={24} aria-hidden /></span><div className="grow"><h3>{cedis(pending)} to check</h3><p className="soft">Mrs. Akosua Frimpong sent a bank slip</p></div><ChevronRight size={24} aria-hidden /></Link>}
      <Money action={<Link className="btn quiet small" to="/finance/balances">Balances</Link>} />
      <section data-tour="today"><div className="head"><h2>Payments today</h2><Sim>Simulated payments</Sim></div>
        <ul className="takings">{[...payments].reverse().map((p) => { const I = METHOD[p.method]; return (
          <li key={p.id}><span className="hit-icon"><I size={20} aria-hidden /></span><div className="grow"><p>{p.name}</p><p className="label">{p.cls}, {p.method}</p></div><div className="num"><p><b>{cedis(p.amount)}</b></p><p className="label">{p.id}, {p.time}</p></div></li>
        ) })}</ul></section>
    </>
  )
}
