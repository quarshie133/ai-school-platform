import { Soon } from '../components/Ui.jsx'
import { ama, scale } from '../data.js'

export default function ReportCard() {
  return (
    <>
    <header className="head">
      <div><p className="soft">Semester 1 results, 4th Grade</p><h1>Report card</h1></div>
      <div className="btns"><Soon className="btn quiet">Send to parent</Soon><Soon className="btn">Print</Soon></div></header>
    <section className="desk" style={{ display: 'flex', justifyContent: 'center' }}>
      <div className="sheet stack g32" style={{ width: '880px', borderRadius: '0' }}>
        <div className="head" style={{ alignItems: 'flex-start' }}>
          <div><h2>American International School, Ghana</h2><p className="soft">No. 1 Jungle Road, East Legon, Accra</p></div>
          <div className="num"><h3>Semester 1 report</h3><p className="soft">2026/2027</p></div></div>
        <div className="head">
          <div><h1>Ama Frimpong</h1><p className="soft">4th Grade, AIS/2020/0147</p></div>
          <div style={{ display: 'flex', gap: '32px' }}>
            <div className="num"><p className="label">Average</p><h2>88.1%</h2></div>
            <div className="num"><p className="label">Grade</p><h2>B+</h2></div>
            <div className="num"><p className="label">Attendance</p><h2>84 of 87</h2></div></div></div>
        <table className="table flush compact">
          <thead>
            <tr><th>Subject</th><th className="num">Quarter 1, %</th><th className="num">Quarter 2, %</th><th className="num">Semester 1, %</th><th>Grade</th></tr></thead>
          <tbody>{ama.map(([s, q1, q2, v, g]) => <tr key={s}><td>{s}</td><td className="num">{q1}</td><td className="num">{q2}</td><td className="num"><b style={{ fontWeight: '500' }}>{v}</b></td><td>{g}</td></tr>)}</tbody></table>
        <dl className="pairs">
          <div><dt>Conduct</dt><dd>E, excellent</dd></div>
          <div><dt>Honor Roll</dt><dd>On track for A/B, no grade below B-</dd></div></dl>
        <div className="form">
          <div><p className="label">Homeroom teacher’s remark</p><p>Ama reads widely and takes part in every lesson. She should practice speaking French at home.</p><p className="soft" style={{ marginTop: '8px' }}>Ms. Abena Serwaa Owusu</p></div>
          <div><p className="label">Head of School’s remark</p><p>A strong semester. Keep it up.</p><p className="soft" style={{ marginTop: '8px' }}>Mr. Samuel Nii Laryea</p></div></div><p className="label" style={{ borderTop: '1px solid var(--color-line)', paddingTop: '16px' }}>{scale.map((g) => `${g.letter} ${g.range}`).join(', ')}. Conduct runs from E, excellent, to U, unsatisfactory.</p></div></section>
    <div className="head" style={{ alignItems: 'center' }}><p className="soft">10 of 31 in the register</p>
      <div className="btns"><Soon className="btn quiet small">Kwadwo Fosu</Soon><Soon className="btn quiet small">Next: Elinam Gakpo</Soon></div></div>
    </>
  )
}
