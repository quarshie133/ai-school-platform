import { Link } from 'react-router-dom'
import { Soon } from '../components/Ui.jsx'
import { IdCard } from 'lucide-react'
import { Portrait } from '../components/Portrait.jsx'
import { ama, cedis } from '../data.js'
import { useSchool } from '../school.js'

const ME = 'Ama Frimpong', BILLED = 1550

export default function StudentProfile() {
  const { arrivedAt, isIn, owes, paid, weeks, students } = useSchool()
  const left = owes(ME), here = isIn(ME), days = students.find((s) => s.name === ME).present
  const off = (d) => d === 'Tue 2 Feb' || (d === 'Fri 19 Feb' && !here)
  const rows = [...paid.filter((p) => p.name === ME).reverse().map((p) => [p.id, p.method, p.amount, p.left, '19 Feb 2027']), ['AIS-R-0638', 'Cash', 500, 250, '19 Feb 2027'], ['AIS-R-0096', 'MoMo', 800, 750, '14 Jan 2027']]
  return (
    <>
    <header><Link to="/admin/students" className="soft">All students</Link>
      <div className="head" style={{ marginTop: '24px', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
          <Portrait name={ME} className="face" />
          <div><h1>Ama Frimpong</h1><p className="soft">4th Grade, admission number AIS/2020/0147</p><p style={{ marginTop: '8px' }}><span className={here ? 'dot' : 'dot part'}></span>{here ? `In school today, arrived ${arrivedAt(ME)}` : 'Not in school today'}</p></div></div>
        <div className="btns"><Link to="/admin/students/card?student=Ama%20Frimpong" className="btn quiet"><IdCard size={24} aria-hidden />ID card</Link><Link to="/admin/fees/record" className="btn">Record payment</Link></div></div></header>
    <div className="cols">
      <div className="grow" style={{ display: 'flex', flexDirection: 'column', gap: '64px' }}>
        <section>
          <div className="head"><h2>Semester 2 fees</h2><p className="soft">Due Friday 19 March 2027</p></div>
          <div className="cols" style={{ justifyContent: 'space-between', margin: '16px 0' }}>
            <div><p className="label">Paid</p><h2>{cedis(BILLED - left, 2)}</h2></div>
            <div className="num"><p className="label"><span className={left ? 'dot part' : 'dot'}></span>Balance</p><h2>{cedis(left, 2)}</h2></div></div>
          <div className="split" role="img" aria-label={`${cedis(BILLED - left)} paid and ${cedis(left)} left, out of ${cedis(BILLED)}`}><i style={{ flex: BILLED - left }}></i>{left > 0 && <i style={{ flex: left }}></i>}</div>
          <table className="table flush foldup" style={{ marginTop: '24px' }}>
            <thead>
              <tr><th>Date</th><th>Receipt</th><th>Method</th><th className="num">Paid, GH₵</th><th className="num">Balance, GH₵</th></tr></thead>
            <tbody>
              {rows.map(([id, how, amount, after, when]) => <tr key={id}><td data-k="Date">{when}</td><td data-k="Receipt">{id}</td><td data-k="Method">{how}</td><td className="num" data-k="Paid">{cedis(amount, 2).slice(4)}</td><td className="num" data-k="Balance">{cedis(after, 2).slice(4)}</td></tr>)}</tbody></table></section>
        <section>
          <div className="head"><h2>Attendance</h2><p className="soft">{days} of the last 30 school days</p></div>
          <div className="cal">{weeks.map((w) => (
            <div className="wk" key={w.week} style={{ flexGrow: Math.max(3, w.days.length) }}><p className="label">{w.week}</p><ol>{w.days.map((x) => <li key={x.label} className={off(x.label) ? 'off' : ''} title={`${x.label}: ${off(x.label) ? 'absent' : 'present'}`}>{x.weekday[0]}</li>)}</ol></div>))}</div><p className="soft" style={{ marginTop: '16px' }}>Absent on Tuesday 2 February{!here && ' and today'}. Semester 1: 84 of 87 days.</p></section>
        <section>
          <div className="head"><h2>Semester 1 results</h2><p className="soft">Average 88.1%, B+</p></div>
          <table className="table flush" style={{ marginTop: '8px' }}>
            <thead>
              <tr><th>Subject</th><th className="num"><span className="wide-only">Quarter 1</span><span className="narrow-only">Q1</span></th><th className="num"><span className="wide-only">Quarter 2</span><span className="narrow-only">Q2</span></th><th className="num"><span className="wide-only">Semester 1</span><span className="narrow-only">Sem</span></th><th>Grade</th></tr></thead>
            <tbody>{ama.map(([s, q1, q2, v, g]) => <tr key={s}><td>{s}</td><td className="num">{q1}</td><td className="num">{q2}</td><td className="num"><b style={{ fontWeight: '500' }}>{v}</b></td><td>{g}</td></tr>)}</tbody></table><Link to="/admin/results" className="btn quiet small" style={{ marginTop: '24px' }}>Open report card</Link></section></div>
      <aside style={{ width: '320px', display: 'flex', flexDirection: 'column', gap: '48px' }}>
        <section><h2>Guardians</h2>
          <dl className="facts">
            <div><dt className="label">Mother, first contact</dt><dd>Mrs. Akosua Frimpong<br /><a href="tel:0240000142">024 000 0142</a></dd></div>
            <div><dt className="label">Father</dt><dd>Mr. Yaw Frimpong<br /><a href="tel:0550000176">055 000 0176</a></dd></div></dl><Link to="/admin/announcements" className="btn quiet small" style={{ marginTop: '16px' }}>Send SMS</Link></section>
        <section><h2>About Ama</h2>
          <dl className="facts">
            <div><dt className="label">Date of birth</dt><dd>3 June 2017, age 9</dd></div>
            <div><dt className="label">Homeroom teacher</dt><dd>Ms. Abena Serwaa Owusu</dd></div>
            <div><dt className="label">Brother at AIS</dt><dd><Soon>Kofi Frimpong, 8th Grade</Soon></dd></div>
            <div><dt className="label">Joined</dt><dd>September 2020</dd></div>
            <div><dt className="label">Home</dt><dd>Adenta, Accra</dd></div></dl></section></aside></div>
    </>
  )
}
