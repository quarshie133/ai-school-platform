import { Link } from 'react-router-dom'
import { Soon } from '../components/Ui.jsx'
import { classes, DIVISIONS, subjects } from '../data.js'

export default function Classes() {
  return (
    <>
    <header className="head">
      <div><p className="soft">16 classes, 364 students</p><h1>Classes and subjects</h1></div><Soon className="btn">Add class</Soon></header>
    <div className="cols" style={{ gap: '48px' }}>
      <section style={{ width: '500px' }}>
        <div className="panel">
          <table className="table">
            <thead>
              <tr><th>Class</th><th>Homeroom teacher</th><th className="num">Students</th></tr></thead>
            <tbody>{DIVISIONS.map((d) => d.classes.map((name, i) => { const c = classes.find((x) => x.name === name); return (
              <tr key={name} style={name === '4th Grade' ? { background: 'var(--color-mist)' } : undefined}><td><Soon>{name}</Soon>{i === 0 && <small>{d.name}</small>}</td><td>{c.teacher}</td><td className="num">{c.students}</td></tr>) }))}</tbody></table></div></section>
      <section className="grow">
        <div className="head"><h2>4th Grade subjects</h2><p className="soft">30 lessons a week</p></div>
        <table className="table flush">
          <thead>
            <tr><th>Subject and teacher</th><th className="num">Lessons</th></tr></thead>
          <tbody>{subjects.map(([name, teacher, n]) => <tr key={name}><td>{name}<small>{teacher}</small></td><td className="num">{n}</td></tr>)}</tbody></table>
        <div className="btns" style={{ marginTop: '24px' }}><Soon className="btn quiet small">Change teachers</Soon><Link to="/admin/timetable" className="btn quiet small">Timetable</Link></div></section></div>
    </>
  )
}
