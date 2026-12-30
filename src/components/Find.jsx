import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CornerDownLeft, IdCard, Receipt, Search } from 'lucide-react'
import { Avatar } from './Ui.jsx'
import { Sheet } from './Sheet.jsx'
import { NAV } from './Shell.jsx'
import { debtors, register, staff, students } from '../data.js'
import { CHILDREN } from '../children.js'
import { SUBJECT } from '../subjects.js'

const pages = (role) => NAV[role].map((x) => ({ name: x.name, to: x.to, Icon: x.Icon, page: true }))
const marks = (kid, to) => CHILDREN[kid].results.map(([s, , , , g], i) => ({ name: s, hint: `${kid}, ${g}`, to: `${to}?child=${kid}&subject=${i}`, Icon: SUBJECT[s] }))
const THINGS = {
  admin: () => [{ name: 'Take a payment', to: '/admin/fees/record', Icon: Receipt, page: true }, { name: 'ID cards', to: '/admin/students/card', Icon: IdCard, page: true }, ...pages('admin'),
    ...students.map((s) => ({ name: s.name, hint: s.cls, also: s.id + s.phone + s.guardian, to: s.name === 'Ama Frimpong' ? '/admin/students/ama' : `/admin/students?open=${s.id}` })),
    ...staff.map((p) => ({ name: p.name, hint: `${p.role}, ${p.works}`, also: p.phone, to: p.name.includes('Owusu') ? '/admin/staff/owusu' : `/admin/staff?find=${encodeURIComponent(p.name)}` }))],
  finance: () => [...pages('finance'), ...[...students.map((s) => [s.name, s.cls, s.id + s.phone + s.guardian]), ...debtors.filter(([n]) => !students.some((s) => s.name === n)).map(([n, cls]) => [n, cls, ''])].map(([n, cls, also]) => ({ name: n, hint: `${cls}, take a payment`, also, to: `/finance/record?student=${encodeURIComponent(n)}` }))],
  gate: () => pages('gate'),
  teacher: () => [...pages('teacher'), ...register.map((r) => ({ name: r.name, hint: `${r.average}%, ${r.grade}`, to: `/teacher?student=${encodeURIComponent(r.name)}` }))],
  parent: () => [...pages('parent'), ...Object.entries(CHILDREN).map(([kid, c]) => ({ name: c.teacher, hint: `${kid}’s homeroom teacher`, to: `/parent/messages?child=${kid} Frimpong` })), ...marks('Ama', '/parent/results'), ...marks('Kofi', '/parent/results')],
  student: () => [...pages('student'), ...marks('Kofi', '/student/results')],
}
const flat = (s) => s.toLowerCase().replace(/[\s./-]/g, '')

export function Find({ role, onClose }) {
  const go = useNavigate()
  const [q, setQ] = useState('')
  const [at, setAt] = useState(0)
  const all = THINGS[role]()
  const list = (q.trim() ? all.filter((x) => flat(x.name + (x.hint ?? '') + (x.also ?? '')).includes(flat(q))) : all.filter((x) => x.page)).slice(0, 8)
  const pick = (x) => { onClose(); go(x.to) }
  const key = (e) => {
    if (e.key === 'Escape') { e.preventDefault(); return onClose() } // the browser would only empty the box
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key]
    if (step && list.length) { e.preventDefault(); setAt((at + step + list.length) % list.length) }
    if (e.key === 'Enter' && list[at]) { e.preventDefault(); pick(list[at]) }
  }
  return (
    <Sheet title="Find" onClose={onClose} className="find">
      <label className="field"><span className="with lead"><Search size={20} aria-hidden /><input data-first type="search" value={q} onChange={(e) => { setQ(e.target.value); setAt(0) }} onKeyDown={key} aria-label="Find" role="combobox" aria-expanded="true" aria-controls="found-list" aria-activedescendant={list[at] ? 'f' + at : undefined} autoComplete="off" placeholder={{ admin: 'A student, a teacher, a page', finance: 'A student or a page', gate: 'A page', teacher: 'A student or a page', parent: 'A subject, a teacher, a page', student: 'A subject or a page' }[role]} /></span></label>
      {list.length ? (
        <ul className="hits" id="found-list" role="listbox" aria-label="Results">{list.map((x, i) => (
          <li key={x.to + x.name} id={'f' + i} role="option" aria-selected={i === at} onPointerMove={() => setAt(i)} onClick={() => pick(x)}>
            {x.Icon ? <span className="hit-icon"><x.Icon size={20} aria-hidden /></span> : <Avatar name={x.name} size={44} />}<span className="grow">{x.name}{x.hint && <small>{x.hint}</small>}</span>{i === at && <CornerDownLeft size={18} aria-hidden />}
          </li>
        ))}</ul>
      ) : <p className="soft">Nothing matches “{q}”</p>}
    </Sheet>
  )
}
