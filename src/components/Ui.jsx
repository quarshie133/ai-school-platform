import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { FlaskConical } from 'lucide-react'

const Toast = createContext(() => {})
export const useToast = () => useContext(Toast)

export function ToastProvider({ children }) {
  const [msg, setMsg] = useState(null)
  const timer = useRef()
  const say = useCallback((text) => {
    clearTimeout(timer.current)
    setMsg(text)
    timer.current = setTimeout(() => setMsg(null), 2600)
  }, [])
  useEffect(() => () => clearTimeout(timer.current), [])
  return (
    <Toast.Provider value={say}>
      {children}
      <div className="toast" role="status" data-on={!!msg}>{msg}</div>
    </Toast.Provider>
  )
}

/** A button whose next step isn't designed yet. It says so instead of doing nothing. */
export function Soon({ className = 'link', children, ...rest }) {
  const say = useToast()
  return <button type="button" className={className} onClick={() => say('Not part of this concept yet')} {...rest}>{children}</button>
}

/** Pill switch. Give `value` and `onChange` to control it, or `start` to let it run itself. */
export function Seg({ options, start, value, onChange, icons, label, fill = true, ...rest }) {
  const [own, setOwn] = useState(start)
  const list = Array.isArray(options) ? options : options.split('|')
  const now = value ?? own
  return (
    <div className={'seg' + (fill ? ' fill' : '')} role="group" aria-label={label} {...rest}>
      {list.map((o) => {
        const Icon = icons?.[o]
        return (
          <button key={o} type="button" aria-pressed={o === now} onClick={() => { setOwn(o); onChange?.(o) }}>
            {Icon && <Icon size={20} aria-hidden />}{o}
          </button>
        )
      })}
    </div>
  )
}

/** Initials on one of the school's four polo-shirt colours, always the same for the same name. */
export function Avatar({ name, size = 44 }) {
  const words = name.replace(/^(Mr|Mrs|Ms)\. /, '').split(' ')
  const tone = [...name].reduce((t, c) => t + c.charCodeAt(0), 0) % 4
  return <span className={`avatar tone-${tone}`} style={{ width: size, height: size, fontSize: size * 0.36 }} aria-hidden>{words[0][0]}{words.at(-1)[0]}</span>
}

export function Ring({ value, size = 120, width = 14, children, label, plain }) {
  const r = (size - width) / 2
  const c = 2 * Math.PI * r
  return (
    <span className="ring" style={{ width: size, height: size }} role="img" aria-label={label} data-plain={plain || undefined}>
      <svg viewBox={`0 0 ${size} ${size}`} aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} strokeWidth={width} className="ring-rest" />
        <circle cx={size / 2} cy={size / 2} r={r} strokeWidth={width} className="ring-fill" strokeDasharray={`${c * value} ${c}`} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
      </svg>
      <span>{children}</span>
    </span>
  )
}

/** Marks anything that would need a real service: AI, SMS or payments. */
export const Sim = ({ children = 'Simulated' }) => <span className="sim"><FlaskConical size={16} aria-hidden />{children}</span>
/** An SMS the platform would send. Nothing leaves the browser. */
export const Sms = ({ to, children }) => <div className="sms"><p className="bubble">{children}</p><p className="label"><Sim>Simulated SMS</Sim>{to && <> to {to}</>}</p></div>
