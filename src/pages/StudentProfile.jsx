import { Link } from 'react-router-dom'
import { Soon } from '../components/Ui.jsx'
import { ama, weeks } from '../data.js'

const OFF = 'Tue 2 Feb'

export default function StudentProfile() {
  return (
    <>
    <header><Link to="/admin/students" className="soft">All students</Link>
      <div className="head" style={{ marginTop: '24px', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
          <div className="photo" role="img" aria-label="Photo not added yet">AF</div>
          <div><h1>Ama Frimpong</h1><p className="soft">4th Grade, admission number AIS/2020/0147</p><p style={{ marginTop: '8px' }}><span className="dot"></span>In school today, arrived 7:08 am</p></div></div>
        <div className="btns"><Soon className="btn quiet">Edit</Soon><Link to="/admin/fees/record" className="btn">Record payment</Link></div></div></header>
    <div className="cols">
      <div className="grow" style={{ display: 'flex', flexDirection: 'column', gap: '64px' }}>
        <section>
          <div className="head"><h2>Semester 2 fees</h2><p className="soft">Due Friday 19 March 2027</p></div>
          <div className="cols" style={{ justifyContent: 'space-between', margin: '16px 0' }}>
            <div><p className="label">Paid</p><h2>GH₵ 1,300.00</h2></div>
            <div className="num"><p className="label"><span className="dot part"></span>Balance</p><h2>GH₵ 250.00</h2></div></div>
          <div className="split" role="img" aria-label="GH₵ 1,300 paid and GH₵ 250 left, out of GH₵ 1,550"><i style={{ flex: '1300' }}></i><i style={{ flex: '250' }}></i></div>
          <table className="table flush" style={{ marginTop: '24px' }}>
            <thead>
              <tr><th>Date</th><th>Receipt</th><th>Method</th><th className="num">Paid, GH₵</th><th className="num">Balance, GH₵</th></tr></thead>
            <tbody>
              <tr><td>19 Feb 2027</td><td><Link to="/admin/fees/record">AIS-R-0638</Link></td><td>Cash</td><td className="num">500.00</td><td className="num">250.00</td></tr>
              <tr><td>14 Jan 2027</td><td><Link to="/admin/fees/record">AIS-R-0096</Link></td><td>MoMo</td><td className="num">800.00</td><td className="num">750.00</td></tr></tbody></table></section>
        <section>
          <div className="head"><h2>Attendance</h2><p className="soft">29 of the last 30 school days</p></div>
          <div className="cal">{weeks.map((w) => (
            <div className="wk" key={w.week} style={{ flexGrow: w.days.length }}><p className="label">{w.week}</p><ol>{w.days.map((x) => <li key={x.label} className={x.label === OFF ? 'off' : ''} title={`${x.label}: ${x.label === OFF ? 'absent' : 'present'}`}>{x.weekday[0]}</li>)}</ol></div>))}</div><p className="soft" style={{ marginTop: '16px' }}>Absent on Tuesday 2 February. Semester 1: 84 of 87 days.</p></section>
        <section>
          <div className="head"><h2>Semester 1 results</h2><p className="soft">Average 88.1%, B+</p></div>
          <table className="table flush" style={{ marginTop: '8px' }}>
            <thead>
              <tr><th>Subject</th><th className="num">Quarter 1</th><th className="num">Quarter 2</th><th className="num">Semester 1</th><th>Grade</th></tr></thead>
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
