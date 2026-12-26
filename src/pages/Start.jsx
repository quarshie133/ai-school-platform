import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const DOORS = [
  ['/login', 'Admin', 'Run the school', '/photos/building.webp', 'The AIS building'],
  ['/teacher', 'Teacher', 'Run a class', '/photos/drawing.webp', 'A student drawing with a pencil'],
  ['/parent', 'Parent', 'Follow your child', '/photos/paintings.webp', 'Paintings by AIS students'],
]

export default function Start() {
  return (
    <>
      <div className="screen-label"><span><b>All roles</b>Start</span><span>Concept design</span></div>
      <main className="start">
        <h1>American International School, Ghana</h1>
        <div className="doors">
          {DOORS.map(([to, role, line, img, alt]) => (
            <Link key={to} to={to} className="door"><img src={img} alt={alt} /><span><b>{role}</b><small>{line}</small></span><ArrowRight size={28} aria-hidden /></Link>
          ))}
        </div>
        <p className="soft">A concept for AIS. The people, results and payments are invented. <Link to="/screens">All screens</Link></p>
      </main>
    </>
  )
}
