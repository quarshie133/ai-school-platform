import { DIVISIONS } from '../data.js'
import { useSchool } from '../school.js'

/* The school drawn like the real one in East Legon: green wing, white window frames, cream tower, tall cypress trees.
   Each window is a class and each dot is a student. */
// High School is on top and Pre-school is on the ground floor. Three rooms to a floor, four for High School.
const WINGS = [...DIVISIONS].reverse().map(({ name, classes: c }) => ({ name, floors: c.length > 4 ? [c.slice(3), c.slice(0, 3)] : [c] }))
const short = (n) => n.replace(' Grade', '').replace('Kindergarten', 'Kinder')

const Tree = ({ className }) => (
  <svg className={'tree ' + className} viewBox="0 0 60 260" aria-hidden><path d="M30 0c10 40 20 90 21 140 1 40-6 70-21 80C15 210 8 180 9 140 10 90 20 40 30 0z" /><path d="M27 215h6v45h-6z" className="trunk" /></svg>
)

export function Building({ mode, picked, onPick }) {
  const { classes } = useSchool()
  const find = (n) => classes.find((c) => c.name === n)
  const off = mode === 'Fees' ? 'debtors' : 'absent'
  return (
    <div className="scene" data-tour="building">
      <Tree className="t1" /><Tree className="t2" /><Tree className="t3" />
      <div className="wing">
        {WINGS.map(({ name, floors }) => <div className="division" key={name}><p>{name}</p>{floors.map((floor) => (
          <div className="floor" key={floor[0]}>
            {floor.map((n) => {
              const c = find(n)
              const word = mode === 'Fees' ? `${c.debtors} of ${c.students} still owe` : `${c.present} of ${c.students} in school`
              return (
                <button key={n} type="button" className="room" aria-pressed={picked === n} aria-label={`${n}, ${word}`} onClick={() => onPick(picked === n ? null : n)}>
                  <span className="room-name"><span>{short(n)}</span><b>{mode === 'Fees' ? c.debtors : c.present}</b></span>
                  <span className="seats">{Array.from({ length: c.students }, (_, i) => <i key={i} data-off={i >= c.students - c[off]} />)}</span>
                </button>
              )
            })}
          </div>
        ))}</div>)}
      </div>
      <div className="tower" aria-hidden>
        <svg viewBox="0 0 100 100" className="clock"><circle cx="50" cy="50" r="44" /><path d="M50 50 69 61M50 50v31" /></svg>
        <i /><i /><b />
      </div>
      <Tree className="t4" /><Tree className="t5" />
    </div>
  )
}
