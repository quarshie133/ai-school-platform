/* A drawn face in the school's polo shirt. Real children's photos never sit beside invented names,
   so ID cards and the gate use these until the school adds its own photos. */
const SKIN = ['#8a5a3b', '#6f4429', '#9a6844', '#7b4d30']
const SHIRT = ['var(--color-forest)', '#e9b400', '#2f63a8', '#b8322a']
const BACK = ['var(--color-cream)', 'var(--color-sky)', 'var(--color-leaf)', 'var(--color-yellow)']
const HAIR = '#1d1512'
// Which hair each sample student has.
const LOOK = { 'Ama Frimpong': 'puffs', 'Kofi Frimpong': 'low', 'Adjoa Nyarko': 'braids', 'Kojo Antwi-Danso': 'low', 'Maame Esi Quansah': 'bun', 'Dela Agbenyega': 'round', 'Rahinatu Iddrisu': 'braids', 'Kwesi Ansah': 'flat', 'Zainab Mohammed': 'puffs', 'Nana Yaw Asiedu': 'flat', 'Edem Kpodo': 'low', 'Nhyira Osei-Tutu': 'round' }

export function Portrait({ name, className = '' }) {
  const n = [...name].reduce((t, c) => t + c.charCodeAt(0), 0)
  const skin = SKIN[n % 4], look = LOOK[name] ?? 'low'
  return (
    <svg className={'portrait ' + className} viewBox="0 0 100 120" role="img" aria-label={`Drawing in place of a photo of ${name}`}>
      <rect width="100" height="120" fill={BACK[(n >> 2) % 4]} />
      {look === 'puffs' && <g fill={HAIR}><circle cx="26" cy="27" r="14" /><circle cx="74" cy="27" r="14" /></g>}
      {look === 'bun' && <circle cx="50" cy="13" r="12" fill={HAIR} />}
      {look === 'round' && <ellipse cx="50" cy="42" rx="33" ry="31" fill={HAIR} />}
      {look === 'braids' && <g stroke={HAIR} strokeWidth="7" strokeLinecap="round" fill="none"><path d="M27 42q-6 22-2 42M34 40q-5 26-2 50M73 42q6 22 2 42M66 40q5 26 2 50" /></g>}
      <path d="M8 120c1-20 14-28 32-30h20c18 2 31 10 32 30z" fill={SHIRT[n % 4]} />
      <path d="M41 74h18v17q-9 9-18 0z" fill={skin} /><path d="M41 80q9 8 18 0v4q-9 8-18 0z" opacity=".18" />
      <path d="m38 89 12 11-9 6zM62 89 50 100l9 6z" fill="#fff" />
      <circle cx="26" cy="54" r="5" fill={skin} /><circle cx="74" cy="54" r="5" fill={skin} />
      <path d="M27 48c0-17 9-26 23-26s23 9 23 26c0 19-11 33-23 33S27 67 27 48z" fill={skin} />
      {look === 'low' && <path d="M26 47c-1-20 9-29 24-29s25 9 24 29c-3-11-9-16-24-16s-21 5-24 16z" fill={HAIR} />}
      {look === 'flat' && <path d="M26 47 27 14q23-6 46 0l1 33c-3-11-9-15-24-15s-21 4-24 15z" fill={HAIR} />}
      {look === 'round' && <path d="M26 46c2-18 10-24 24-24s22 6 24 24c-4-8-12-13-24-13s-20 5-24 13z" fill={HAIR} />}
      {['puffs', 'braids', 'bun'].includes(look) && <><path d="M26 47c0-19 9-28 24-28s24 9 24 28c-5-10-13-14-24-15-11 1-19 5-24 15z" fill={HAIR} /><path d="M50 20v11" stroke={skin} strokeWidth="1.5" /></>}
      <g fill="none" stroke={HAIR} strokeWidth="2.2" strokeLinecap="round"><path d="M35 46q5-3 9 0M56 46q5-3 9 0" /></g>
      <circle cx="40" cy="53" r="3" fill={HAIR} /><circle cx="60" cy="53" r="3" fill={HAIR} />
      <path d="M47 62q3 2.5 6 0" fill="none" stroke="#000" strokeOpacity=".35" strokeWidth="2" strokeLinecap="round" />
      <path d="M41 68q9 9 18 0-9 2-18 0z" fill="#fff" />
    </svg>
  )
}
