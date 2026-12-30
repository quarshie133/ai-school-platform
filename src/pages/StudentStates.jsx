import { Link } from 'react-router-dom'
import { Soon } from '../components/Ui.jsx'

export default function StudentStates() {
  return (
    <>
    <header className="head">
      <div><p className="soft">364 students in 16 classes</p><h1>Students</h1></div><Link to="/admin/admissions" className="btn">Add student</Link></header>
    <section><h3 style={{ marginBottom: '12px' }}>Loading</h3>
      <div className="panel" aria-busy="true">
        <table className="table">
          <thead>
            <tr><th>Student</th><th>Class</th><th className="wide-only">Guardian</th><th className="num wide-only">Present, last 30 days</th><th className="wide-only">Semester 2 fees</th><th className="num">Balance, GH₵</th></tr></thead>
          <tbody>
            <tr><td><span className="bone" style={{ width: '148px' }}></span></td><td><span className="bone" style={{ width: '64px' }}></span></td><td className="wide-only"><span className="bone" style={{ width: '180px' }}></span></td><td className="wide-only"><span className="bone" style={{ width: '72px', marginLeft: 'auto' }}></span></td><td className="wide-only"><span className="bone" style={{ width: '88px' }}></span></td><td><span className="bone" style={{ width: '64px', marginLeft: 'auto' }}></span></td></tr>
            <tr><td><span className="bone" style={{ width: '120px' }}></span></td><td><span className="bone" style={{ width: '64px' }}></span></td><td className="wide-only"><span className="bone" style={{ width: '152px' }}></span></td><td className="wide-only"><span className="bone" style={{ width: '72px', marginLeft: 'auto' }}></span></td><td className="wide-only"><span className="bone" style={{ width: '88px' }}></span></td><td><span className="bone" style={{ width: '64px', marginLeft: 'auto' }}></span></td></tr>
            <tr><td><span className="bone" style={{ width: '168px' }}></span></td><td><span className="bone" style={{ width: '64px' }}></span></td><td className="wide-only"><span className="bone" style={{ width: '196px' }}></span></td><td className="wide-only"><span className="bone" style={{ width: '72px', marginLeft: 'auto' }}></span></td><td className="wide-only"><span className="bone" style={{ width: '88px' }}></span></td><td><span className="bone" style={{ width: '64px', marginLeft: 'auto' }}></span></td></tr>
            <tr><td><span className="bone" style={{ width: '136px' }}></span></td><td><span className="bone" style={{ width: '64px' }}></span></td><td className="wide-only"><span className="bone" style={{ width: '164px' }}></span></td><td className="wide-only"><span className="bone" style={{ width: '72px', marginLeft: 'auto' }}></span></td><td className="wide-only"><span className="bone" style={{ width: '88px' }}></span></td><td><span className="bone" style={{ width: '64px', marginLeft: 'auto' }}></span></td></tr></tbody></table></div></section>
    <section><h3 style={{ marginBottom: '12px' }}>Nothing found</h3>
      <div className="panel state"><h2>No student matches “Abena Sarpomaa”</h2><p className="soft">Check the spelling, or search by admission number or guardian’s phone.</p><Soon className="btn quiet small">Clear search</Soon></div></section>
    <section><h3 style={{ marginBottom: '12px' }}>Could not load</h3>
      <div className="panel state"><h2><span className="dot owed"></span>The student list did not load</h2><p className="soft">Check the internet connection, then try again. Nothing has been lost.</p><Soon className="btn small">Try again</Soon></div></section>
    </>
  )
}
