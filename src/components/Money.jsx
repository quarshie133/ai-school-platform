import { useState } from 'react'
import { Banknote, CreditCard, Landmark, Smartphone, Wallet } from 'lucide-react'
import { cedis } from '../data.js'
import { useSchool } from '../school.js'

export const METHOD = { MoMo: Smartphone, Cash: Banknote, Bank: Landmark, Card: CreditCard }
const SHADES = ['s0', 's1', 's2', 's3']

/** The semester's fees as one bar: how families paid, and what is left. */
export function Money({ action }) {
  const { methods, school } = useSchool()
  const parts = [...methods.map((m, i) => ({ ...m, cls: SHADES[i], Icon: METHOD[m.name] })), { name: 'Not paid yet', amount: school.owed, cls: 'owe', Icon: Wallet }]
  const [on, setOn] = useState(null)
  const now = parts.find((p) => p.name === on) ?? { name: 'Collected this semester', amount: school.collected }
  return (
    <section data-tour="money">
      <div className="head"><div aria-live="polite"><p className="soft">{now.name}</p><h1 className="num-l">{cedis(now.amount)}</h1></div>{action}</div>
      <div className="flow" onPointerLeave={() => setOn(null)}>
        {parts.map(({ name, amount, cls, Icon }) => (
          <button key={name} type="button" className={cls} style={{ flexGrow: amount }} data-dim={on && on !== name ? true : undefined} aria-label={`${name}, ${cedis(amount)}`}
            onPointerEnter={() => setOn(name)} onFocus={() => setOn(name)} onBlur={() => setOn(null)} onClick={() => setOn(name)}><Icon size={24} aria-hidden /><span>{name === 'Not paid yet' ? 'Unpaid' : name}</span></button>
        ))}
      </div>
    </section>
  )
}
