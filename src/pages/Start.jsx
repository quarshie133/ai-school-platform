import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useToast } from '../components/Ui.jsx'
import { startOver } from '../store.js'

const DOORS = [
  ['/login?role=admin', 'Admin', 'Run the school', '/photos/building.webp', 'The AIS building'],
  ['/login?role=finance', 'Finance', 'Follow the fees', null],
  ['/login?role=teacher', 'Teacher', 'Run a class', '/photos/drawing.webp', 'A student drawing with a pencil'],
  ['/login?role=parent', 'Parent', 'Follow your child', '/photos/paintings.webp', 'Paintings by AIS students'],
  ['/login?role=student', 'Student', 'See your day', '/photos/robot-close.webp', 'Students’ hands building a robot'],
  ['/login?role=gate', 'Gate', 'Check students in', '/photos/field.webp', 'Students lined up on the school field'],
]
// Finance has no photo of its own, so it shows the fees bar from its dashboard.
const Bars = () => <div className="doorbars" aria-hidden><i className="s0" /><i className="s1" /><i className="s2" /><i className="s3" /><i className="owe" /></div>

export default function Start() {
  const say = useToast()
  return (
    <>
      <main className="start">
        <h1>American International School, Ghana</h1>
        <div className="doors">
          {DOORS.map(([to, role, line, img, alt]) => (
            <Link key={to} to={to} className="door">{img ? <img src={img} srcSet={`${img.replace('.webp', '-small.webp')} 640w, ${img} 1400w`} sizes="(max-width: 700px) 50vw, 33vw" alt={alt} /> : <Bars />}<span><b>{role}</b><small>{line}</small></span><ArrowRight size={28} aria-hidden /></Link>
          ))}
        </div>
        <p className="soft">A concept for AIS. The people, results and payments are invented. AI, SMS and payments are simulated. <Link to="/screens">All screens</Link> <button type="button" className="link restart" onClick={() => { startOver(); say('Back to the sample data') }}>Start the demo over</button></p>
      </main>
    </>
  )
}
