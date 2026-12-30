import { Link } from 'react-router-dom'
import { Soon } from '../components/Ui.jsx'
import { useSchool } from '../school.js'

export default function StaffProfile() {
  const { classes } = useSchool()
  return (
    <>
    <header><Link to="/admin/staff" className="soft">All staff</Link>
      <div className="head" style={{ marginTop: '24px', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
          <div className="photo" role="img" aria-label="Photo not added yet">AO</div>
          <div><h1>Ms. Abena Serwaa Owusu</h1><p className="soft">Homeroom teacher, 4th Grade. Staff number AIS/S/014</p><p style={{ marginTop: '8px' }}><span className="dot"></span>In school today</p></div></div><Soon className="btn quiet">Edit</Soon></div></header>
    <div className="cols">
      <div className="grow stack" style={{ gap: '64px' }}>
        <section>
          <div className="head"><h2>Lessons</h2><p className="soft">26 lessons a week</p></div>
          <table className="table flush">
            <thead>
              <tr><th>Class</th><th>Subject</th><th className="num">Lessons a week</th></tr></thead>
            <tbody>
              <tr><td>4th Grade</td><td>English Language Arts</td><td className="num">7</td></tr>
              <tr><td>4th Grade</td><td>Mathematics</td><td className="num">7</td></tr>
              <tr><td>4th Grade</td><td>Science</td><td className="num">4</td></tr>
              <tr><td>4th Grade</td><td>Social Studies</td><td className="num">3</td></tr>
              <tr><td>4th Grade</td><td>Bible</td><td className="num">2</td></tr>
              <tr><td>5th Grade</td><td>Social Studies</td><td className="num">3</td></tr></tbody></table></section>
        <section>
          <div className="head"><h2>4th Grade this semester</h2><Link to="/teacher/report">Class report</Link></div>
          <dl className="pairs" style={{ marginTop: '16px' }}>
            <div><dt>Students</dt><dd>31</dd></div>
            <div><dt>Present today</dt><dd>{classes.find((c) => c.name === '4th Grade').present}</dd></div>
            <div><dt>Semester 1 class average</dt><dd>79.9%</dd></div>
            <div><dt>Attendance taken on time</dt><dd>30 of the last 30 days</dd></div></dl></section></div>
      <aside style={{ width: '320px' }} className="stack g48">
        <section><h2>Contact</h2>
          <dl className="facts">
            <div><dt className="label">Phone</dt><dd><a href="tel:0240000121">024 000 0121</a></dd></div>
            <div><dt className="label">Emergency contact</dt><dd>Mr. Kwaku Owusu, brother<br />055 000 0190</dd></div></dl></section>
        <section><h2>Work record</h2>
          <dl className="facts">
            <div><dt className="label">Joined</dt><dd>September 2019</dd></div>
            <div><dt className="label">Qualification</dt><dd>B.Ed. Elementary Education</dd></div>
            <div><dt className="label">Present</dt><dd>30 of the last 30 days</dd></div>
            <div><dt className="label">Leave used</dt><dd>3 of 15 days</dd></div></dl></section></aside></div>
    </>
  )
}
