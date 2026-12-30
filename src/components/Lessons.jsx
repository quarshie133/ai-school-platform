import { SUBJECT } from '../subjects.js'

/** A child's lessons today, as a row of stops. */
export const Lessons = ({ list }) => (
  <ol className="stops">{list.map((x) => { const I = SUBJECT[x.subject]; return <li key={x.time} title={x.teacher}><span><I size={22} aria-hidden /></span><b>{x.subject}</b><small>{x.time.split('–')[0]}</small></li> })}</ol>
)
