import { FeeTabs } from '../components/FeeTabs.jsx'
import { Soon } from '../components/Ui.jsx'
import { DIVISIONS, levels } from '../data.js'
import { useSchool } from '../school.js'

const n = (x) => x.toLocaleString('en-GB')

export default function FeeStructure() {
  const { classes, methods, payments, school, today } = useSchool()
  const most = Math.max(...methods.map((m) => m.amount))
  return (
    <>
    <header className="head">
      <div><p className="soft">Semester 2, all amounts in GH₵</p><h1>Fees</h1></div><FeeTabs /></header>
    <section>
      <div className="panel">
        <table className="table foldup">
          <thead>
            <tr><th>Division</th><th className="num">Tuition</th><th className="num">Capital levy</th><th className="num">Per student</th><th className="num">Students</th><th className="num">Billed</th></tr></thead>
          <tbody>{DIVISIONS.map((d, i) => { const [, tuition, levy, total] = levels[i]; const all = d.classes.reduce((t, c) => t + classes.find((x) => x.name === c).students, 0); return (
            <tr key={d.name}><td><b style={{ fontWeight: '500' }}>{d.name}</b><small>{d.classes[0]} to {d.classes.at(-1)}</small></td><td className="num" data-k="Tuition">{n(tuition)}</td><td className="num" data-k="Capital levy">{n(levy)}</td><td className="num" data-k="Per student"><b style={{ fontWeight: '500' }}>{n(total)}</b></td><td className="num" data-k="Students">{all}</td><td className="num" data-k="Billed">{n(all * total)}</td></tr>) })}</tbody><tfoot>
            <tr><td><b style={{ fontWeight: '500' }}>All classes</b></td><td colSpan={3} className="wide-only"></td><td className="num" data-k="Students">{school.students}</td><td className="num" data-k="Billed"><b style={{ fontWeight: '500' }}>{n(school.billed)}</b></td></tr></tfoot></table></div>
      <div className="head" style={{ marginTop: '24px', alignItems: 'center' }}><p className="soft">Due in full by Friday 19 March 2027. Changing a fee now also changes bills already sent.</p>
        <div className="btns"><Soon className="btn quiet small">Edit fees</Soon><Soon className="btn small">Set 2027/2028 fees</Soon></div></div></section>
    <section className="cols">
      <div className="grow"><h2>How families have paid</h2><p className="soft" style={{ margin: '4px 0 16px' }}>GH₵ {n(school.collected)} collected this semester</p>
        <ul className="bars">{methods.map((m) => <li key={m.name}><span>{m.name}</span><i style={{ width: `${(m.amount / most) * 100}%` }}></i><span className="num">{n(m.amount)}</span></li>)}</ul></div>
      <div style={{ width: '320px' }}><h2 style={{ marginBottom: '16px' }}>Today</h2>
        <dl className="pairs">
          <div><dt>Received</dt><dd>GH₵ {n(today)}</dd></div>
          <div><dt>Payments</dt><dd>{payments.length}</dd></div>
          <div><dt>Last receipt</dt><dd>{payments.at(-1).id}</dd></div></dl></div></section>
    </>
  )
}
