import { FeeTabs } from '../components/FeeTabs.jsx'
import { Link } from 'react-router-dom'
import { Soon } from '../components/Ui.jsx'
import { classes, debtors } from '../data.js'

const n = (x) => x.toLocaleString('en-GB')
const MOST = Math.max(...classes.map((c) => c.owed))

export default function Balances() {
  return (
    <>
    <header className="head">
      <div><p className="soft">96 of 364 students still owe</p><h1>GH₵ 72,800.00 to collect</h1></div><FeeTabs /></header>
    <section>
      <div className="head" style={{ marginBottom: '16px' }}><h2>Largest balances</h2><Link to="/admin/announcements" className="btn small">Remind all by SMS</Link></div>
      <div className="panel">
        <table className="table">
          <thead>
            <tr><th>Student</th><th>Class</th><th className="num">Billed, GH₵</th><th className="num">Paid, GH₵</th><th className="num">Balance, GH₵</th><th></th></tr></thead>
          <tbody>{debtors.map(([name, cls, billed, paid, owes]) => (
            <tr key={name}><td><Soon>{name}</Soon></td><td>{cls}</td><td className="num">{n(billed)}</td><td className="num">{n(paid)}</td><td className="num"><b style={{ fontWeight: '500' }}>{n(owes)}</b></td><td><Link to="/admin/announcements">Send reminder</Link></td></tr>))}</tbody></table></div><p className="soft" style={{ marginTop: '16px' }}>Showing 8 of 96. Everyone else owes GH₵ 1,250 or less.</p></section>
    <section><h2>Outstanding by class</h2><p className="soft" style={{ margin: '4px 0 16px' }}>In GH₵</p>
      <ul className="bars" style={{ columns: '2', columnGap: '64px' }}>{classes.map((c) => (
        <li key={c.name} style={{ breakInside: 'avoid' }}><span>{c.name}</span><i style={{ width: `${(c.owed / MOST) * 100}%` }}></i><span className="num">{n(c.owed)}</span></li>))}</ul></section>
    </>
  )
}
