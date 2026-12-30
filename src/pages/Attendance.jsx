import { useState } from 'react'
import { Check, X } from 'lucide-react'
import { Avatar, useToast } from '../components/Ui.jsx'
import { register } from '../data.js'
import { stamp } from '../clock.js'
import { useSchool } from '../school.js'
import { useKept } from '../store.js'

export default function Attendance() {
  const say = useToast()
  const { gone, mark } = useSchool()
  const away = register.filter((r) => gone.includes(r.name)).map((r) => r.name)
  const [time, setTime] = useKept('register', '8:05 am') // when attendance was last saved
  const [saved, setSaved] = useState(false)
  const tap = (n) => { setSaved(false); mark(n) }
  return (
    <>
      <header className="head"><div><p className="soft">Friday 19 February, {time}</p><h1>Who is away?</h1></div></header>
      <section>
        <div className="tiles" data-tour="register">{register.map(({ name }) => { const off = away.includes(name); return (
          <button key={name} type="button" aria-pressed={off} aria-label={`${name}, ${off ? 'away' : 'here'}`} onClick={() => tap(name)}><Avatar name={name} size={56} /><span>{name}</span><i>{off ? <X size={18} aria-hidden /> : <Check size={18} aria-hidden />}</i></button>
        ) })}</div>
        <div className="tally"><div className="grow"><p aria-live="polite"><b className="big">{register.length - away.length}</b> here <b className="big" style={{ marginLeft: 16 }}>{away.length}</b> away</p><div className="split" aria-hidden><i style={{ flexGrow: register.length - away.length }} />{away.length > 0 && <i style={{ flexGrow: away.length }} />}</div></div>
          <button type="button" className="btn" disabled={saved} onClick={() => { setSaved(true); setTime(stamp()); say('Attendance saved') }}>{saved ? <><Check size={24} aria-hidden />Saved</> : 'Save'}</button></div>
      </section>
    </>
  )
}
