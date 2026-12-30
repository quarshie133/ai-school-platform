import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Compass, X } from 'lucide-react'
import { TOURS } from '../tours.js'

const Ctx = createContext(null)
export const useTour = () => useContext(Ctx)

const seen = (role) => { try { return localStorage.getItem('tour-' + role) } catch { return '1' } }
const remember = (role) => { try { localStorage.setItem('tour-' + role, '1') } catch { /* private window */ } }

export function TourProvider({ children }) {
  const [role, setRole] = useState(null)
  const [step, setStep] = useState(0)
  const start = useCallback((r) => { remember(r); setStep(0); setRole(r) }, [])
  const stop = useCallback(() => setRole(null), [])
  return (
    <Ctx.Provider value={{ start, running: !!role }}>
      {children}
      {role && <Spotlight steps={TOURS[role]} step={step} setStep={setStep} stop={stop} />}
    </Ctx.Provider>
  )
}

const visible = (sel) => [...document.querySelectorAll(sel)].find((e) => e.getClientRects().length)

function Spotlight({ steps, step, setStep, stop }) {
  const s = steps[step]
  const go = useNavigate()
  const { pathname } = useLocation()
  const [box, setBox] = useState(null)
  const next = useRef()
  const card = useRef()
  const last = step === steps.length - 1

  useEffect(() => { if (pathname !== s.path) go(s.path) }, [s, pathname, go])

  // Follow the element while the page scrolls or changes size.
  useLayoutEffect(() => {
    if (pathname !== s.path) return
    let raf, found = false, tries = 0
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const track = () => {
      const el = visible(`[data-tour="${s.target}"]`)
      if (el) {
        if (!found) {
          found = true
          const r = el.getBoundingClientRect()
          if (![el, el.closest('.bar'), el.closest('.side')].some((e) => e && ['sticky', 'fixed'].includes(getComputedStyle(e).position)))
            window.scrollBy({ top: r.top - Math.max(90, (innerHeight - r.height) / 2 - 90), behavior: still ? 'auto' : 'smooth' })
        }
        const r = el.getBoundingClientRect()
        setBox((b) => b && b.x === r.x && b.y === r.y && b.w === r.width && b.h === r.height ? b : { x: r.x, y: r.y, w: r.width, h: r.height })
      } else if (++tries > 90) setBox(null)
      raf = requestAnimationFrame(track)
    }
    track()
    next.current?.focus({ preventScroll: true })
    return () => cancelAnimationFrame(raf)
  }, [s, pathname])

  useEffect(() => {
    const key = (e) => {
      if (e.key === 'Escape') stop()
      if (e.key === 'ArrowRight' && !last) setStep(step + 1)
      if (e.key === 'ArrowLeft' && step) setStep(step - 1)
      if (e.key === 'Tab') {
        const b = [...card.current.querySelectorAll('button')]
        const i = b.indexOf(document.activeElement)
        e.preventDefault()
        b[(i + (e.shiftKey ? -1 : 1) + b.length) % b.length].focus()
      }
    }
    addEventListener('keydown', key)
    return () => removeEventListener('keydown', key)
  }, [step, last, setStep, stop])

  const Icon = s.icon
  const W = Math.min(340, innerWidth - 32), H = card.current?.offsetHeight ?? 230, gap = 20
  let pos = { left: (innerWidth - W) / 2, top: innerHeight - H - 24 }
  if (box) {
    const clampY = (y) => Math.max(16, Math.min(y, innerHeight - H - 16))
    const clampX = (x) => Math.max(16, Math.min(x, innerWidth - W - 16))
    if (box.x + box.w + gap + W < innerWidth) pos = { left: box.x + box.w + gap, top: clampY(box.y) }
    else if (box.x - gap - W > 0) pos = { left: box.x - gap - W, top: clampY(box.y) }
    else if (box.y + box.h + gap + H < innerHeight) pos = { left: clampX(box.x), top: box.y + box.h + gap }
    else if (box.y - gap - H > 0) pos = { left: clampX(box.x), top: box.y - gap - H }
    else pos = { left: clampX(box.x + box.w), top: innerHeight - H - 16 }
  }
  return (
    <div className="tour">
      <div className="tour-hole" style={box ? { left: box.x - 8, top: box.y - 8, width: box.w + 16, height: box.h + 16 } : { left: '50%', top: '50%', width: 0, height: 0 }} />
      <div className="tour-card" ref={card} role="dialog" aria-modal="true" aria-labelledby="tour-t" style={{ ...pos, width: W }}>
        <div className="tour-top"><span className="tour-icon"><Icon size={28} aria-hidden /></span>
          <button type="button" className="round" onClick={stop} aria-label="Close the tour"><X size={20} /></button></div>
        <h2 id="tour-t">{s.title}</h2>
        <p>{s.text}</p>
        <div className="tour-foot">
          <span className="tour-dots" role="img" aria-label={`Step ${step + 1} of ${steps.length}`}>{steps.map((_, i) => <i key={i} data-on={i <= step} />)}</span>
          {step > 0 && <button type="button" className="round" onClick={() => setStep(step - 1)} aria-label="Back"><ArrowLeft size={20} /></button>}
          <button type="button" className="btn small" ref={next} onClick={() => last ? stop() : setStep(step + 1)}>{last ? 'Done' : <>Next<ArrowRight size={20} aria-hidden /></>}</button>
        </div>
      </div>
    </div>
  )
}

/** Offered once to each new visitor, then only from the "Show me around" button. */
export function TourOffer({ role }) {
  const { start, running } = useTour()
  const [open, setOpen] = useState(() => !seen(role))
  if (!open || running) return null
  const close = () => { remember(role); setOpen(false) }
  return (
    <div className="offer" role="region" aria-label="Take a tour">
      <span className="tour-icon"><Compass size={28} aria-hidden /></span>
      <div><h3>New here?</h3><p className="soft">{TOURS[role].length} quick stops</p></div>
      <button type="button" className="btn small" onClick={() => { setOpen(false); start(role) }}>Show me</button>
      <button type="button" className="round" onClick={close} aria-label="Not now"><X size={20} /></button>
    </div>
  )
}
