import { Soon } from '../components/Ui.jsx'
import { scale, terms } from '../data.js'

export default function Settings() {
  return (
    <>
    <header className="head">
      <div><p className="soft">Only the Head of School can change these</p><h1>Settings</h1></div><Soon className="btn">Save changes</Soon></header>
    <section className="cols">
      <div style={{ width: '240px' }}><h2>School profile</h2><p className="soft">Printed on receipts and report cards.</p></div>
      <div className="grow form">
        <label className="field wide"><span className="label">School name</span><input type="text" defaultValue="American International School, Ghana" /></label>
        <label className="field wide"><span className="label">Address</span><input type="text" defaultValue="No. 1 Jungle Road, East Legon, Accra" /></label>
        <label className="field "><span className="label">Email</span><input type="text" defaultValue="info@aisghana.org" /></label>
        <label className="field "><span className="label">Name shown in SMS</span><input type="text" defaultValue="AIS" /></label>
        <div className="field wide"><span className="label">School crest</span>
          <div className="panel crest"><img src="/photos/building.webp" alt="The AIS building, with the school crest on its front wall" /><div className="grow"><p>The crest is on the building</p><p className="soft">It goes on receipts, report cards and ID cards once the school agrees and sends its file.</p></div><Soon className="btn quiet small">Add the file</Soon></div></div></div></section>
    <section className="cols">
      <div style={{ width: '240px' }}><h2>Academic year</h2><p className="soft">2026/2027</p></div>
      <div className="grow">
        <table className="table flush foldup">
          <thead>
            <tr><th>Quarter</th><th>Starts</th><th>Ends</th><th className="num">School days</th><th></th></tr></thead>
          <tbody>{terms.map(([sem, q, from, to, n], i) => (
            <tr key={q}><td><b style={{ fontWeight: '500' }}>{q}</b><small>{sem}</small></td><td data-k="Starts">{from}</td><td data-k="Ends">{to}</td><td className="num" data-k="School days">{n}</td><td data-k="Now">{i === 2 && <span className="dot"></span>}{['Finished', 'Finished', 'Now', 'Next'][i]}</td></tr>))}</tbody></table>
        <div style={{ marginTop: '24px' }}><Soon className="btn quiet small">Add 2027/2028</Soon></div></div></section>
    <section className="cols">
      <div style={{ width: '240px' }}><h2>Grading scales</h2><p className="soft">Each age group has its own.</p></div>
      <div className="grow stack g32">
        <div><h3>Pre-K2 to 2nd Grade</h3><ol className="scale skills">{['Beginning', 'Developing', 'Satisfactory', 'Independent'].map((w, i) => <li key={w}><b>{i + 1}</b><small>{w}</small></li>)}</ol></div>
        <div><h3>3rd to 12th Grade</h3><p className="soft">GPA points count from 6th Grade.</p><ol className="scale letters">{scale.map((g) => <li key={g.letter} className={`mark-${g.letter[0]}`}><b>{g.letter}</b><small>{g.range}</small><small>{Number(g.points).toFixed(2)}</small></li>)}</ol></div></div></section>
    </>
  )
}
