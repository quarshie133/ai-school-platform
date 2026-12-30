import { Link } from 'react-router-dom'
import { Bell } from 'lucide-react'
import { FeeTabs, useFees } from '../components/FeeTabs.jsx'
import { useToast } from '../components/Ui.jsx'
import { cedis } from '../data.js'
import { useSchool } from '../school.js'

const n = (x) => x.toLocaleString('en-GB')

export default function Balances() {
  const { classes, debtors, school } = useSchool()
  const { finance, record } = useFees()
  const say = useToast()
  const most = Math.max(...classes.map((c) => c.owed), 1)
  // Finance can't open Announcements, so its reminders go straight out.
  const remind = (inside, to, className) => finance
    ? <button type="button" className={className ?? 'link'} onClick={() => say(`Simulated. SMS reminder for ${to}.`)}>{inside}</button>
    : <Link to="/admin/announcements?for=Fees" className={className}>{inside}</Link>
  return (
    <>
    <header className="head">
      <div><p className="soft">{school.debtors} of {school.students} students still owe</p><h1>{cedis(school.owed, 2)} to collect</h1></div><FeeTabs /></header>
    <section>
      <div className="head" style={{ marginBottom: '16px' }}><h2>Largest balances</h2>{remind('Remind all by SMS', 'everyone who owes', 'btn small')}</div>
      <div className="panel">
        <table className="table">
          <thead>
            <tr><th>Student</th><th>Class</th><th className="num wide-only">Billed, GH₵</th><th className="num wide-only">Paid, GH₵</th><th className="num">Balance<span className="wide-only">, GH₵</span></th><th></th></tr></thead>
          <tbody>{debtors.map(({ name, cls, billed, balance }) => (
            <tr key={name}><td><Link to={`${record}?student=${encodeURIComponent(name)}`}>{name}</Link></td><td>{cls}</td><td className="num wide-only">{n(billed)}</td><td className="num wide-only">{n(billed - balance)}</td><td className="num"><b>{n(balance)}</b></td><td>{remind(<><span className="wide-only">Send reminder</span><Bell className="narrow-only" size={20} aria-label="Send reminder" /></>, `${name}’s guardian`)}</td></tr>))}</tbody></table></div><p className="soft" style={{ marginTop: '16px' }}>Showing {debtors.length} of {school.debtors}. Everyone else owes GH₵ 1,250 or less.</p></section>
    <section><h2>Outstanding by class</h2><p className="soft" style={{ margin: '4px 0 16px' }}>In GH₵</p>
      <ul className="bars" style={{ columns: '2', columnGap: '64px' }}>{classes.map((c) => (
        <li key={c.name} style={{ breakInside: 'avoid' }}><span>{c.name}</span><i style={{ width: `${(c.owed / most) * 100}%` }}></i><span className="num">{n(c.owed)}</span></li>))}</ul></section>
    </>
  )
}
