import { Check } from 'lucide-react'
import { dueDay, useHomework } from '../homework.js'
import { SUBJECT } from '../subjects.js'

/** With `tick` the student can mark work as done. Without it, a parent only looks. */
export function Homework({ child, tick }) {
  const { list, toggle } = useHomework(child)
  return (
    <ul className="tasks">{list.map((x) => {
      const I = SUBJECT[x.subject]
      const inside = <><i className="box">{x.done && <Check size={20} strokeWidth={3} aria-hidden />}</i><I size={24} aria-hidden /><span className="grow">{x.task}<small>{x.subject}</small>{x.text && <small>{x.text}</small>}{x.file && <small>{x.file}, sample file</small>}</span><small className="due">{x.fixed ? 'Handed in' : x.done ? 'Done' : dueDay(x.due)}</small></>
      return <li key={x.id} data-done={x.done || undefined}>{tick && !x.fixed ? <button type="button" aria-pressed={x.done} onClick={() => toggle(x.task)}>{inside}</button> : <div>{inside}</div>}</li>
    })}</ul>
  )
}
