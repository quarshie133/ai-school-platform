import { useEffect, useRef, useState } from 'react'
import { Outlet, useLocation, useMatches, useNavigate, useNavigationType } from 'react-router-dom'
import { Compass, Monitor, Smartphone } from 'lucide-react'
import { useKept } from '../store.js'
import { useTour } from './Tour.jsx'

/* The strip on top belongs to the demo, not to the product: who you are, which screen, and desktop or mobile.
   The view that doesn't match your screen opens in a frame of its own width, so it is the real layout and not a picture. */
export const framed = window.name === 'ais-view' && window.parent !== window
if (framed) document.documentElement.classList.add('framed')

const ROLES = ['admin', 'finance', 'teacher', 'parent', 'student', 'gate']
const NAMES = { admin: 'Admin', finance: 'Finance', gate: 'Gate', teacher: 'Teacher', parent: 'Parent', student: 'Student' }
const PHONE = 700, WIDE = 1280
const tell = (win, data) => win?.postMessage({ ais: true, ...data }, location.origin)
const useHear = (from, act) => {
  const latest = useRef(act)
  useEffect(() => { latest.current = act })
  useEffect(() => {
    const hear = (e) => { if (e.origin === location.origin && e.data?.ais && e.source === from()) latest.current(e.data) }
    addEventListener('message', hear)
    return () => removeEventListener('message', hear)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
}

function useSize() {
  const [size, setSize] = useState([innerWidth, innerHeight])
  useEffect(() => { const f = () => setSize([innerWidth, innerHeight]); addEventListener('resize', f); return () => removeEventListener('resize', f) }, [])
  return size
}

function useWhere() {
  const at = useLocation()
  const name = useMatches().at(-1)?.handle ?? ''
  const role = [at.pathname.split('/')[1], new URLSearchParams(at.search).get('role')].find((r) => ROLES.includes(r)) ?? (at.pathname === '/login' ? 'admin' : null)
  return { at, name, role }
}

export function Root() {
  return framed ? <Inner /> : <Outer />
}

function useTitle({ at, name, role }) {
  useEffect(() => { document.title = `${role ? NAMES[role] + ': ' : ''}${name}, AIS` }, [name, role])
  useEffect(() => { scrollTo(0, 0) }, [at.pathname])
}

function Inner() {
  const where = useWhere(), go = useNavigate(), { start } = useTour()
  useTitle(where)
  const here = where.at.pathname + where.at.search
  useEffect(() => { tell(window.parent, { at: here }) }, [here])
  useHear(() => window.parent, (m) => { if (m.go && m.go !== here) go(m.go); if (m.tour) start(m.tour) })
  return <Outlet />
}

function Outer() {
  const where = useWhere(), go = useNavigate(), how = useNavigationType(), { start } = useTour()
  const { at, name, role } = where
  const [w, h] = useSize()
  const [chosen, choose] = useKept('view', null)
  const own = w > PHONE ? 'Desktop' : 'Mobile'
  const view = chosen ?? own
  const other = view !== own
  const frame = useRef()
  const strip = useRef()
  const here = at.pathname + at.search
  useTitle(where)

  useHear(() => frame.current?.contentWindow, (m) => { if (m.at && m.at !== here) go(m.at, { replace: true }) })
  // The browser's back button can move this page without the frame, so pass it on.
  useEffect(() => { if (other && how === 'POP') tell(frame.current?.contentWindow, { go: here }) }, [other, how, here])
  // Ctrl K also works when the frame doesn't have the focus.
  useEffect(() => {
    if (!other) return
    const key = (e) => { const w = frame.current?.contentWindow; if (w && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); w.focus(); w.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'k', ctrlKey: true })) } }
    addEventListener('keydown', key)
    return () => removeEventListener('keydown', key)
  }, [other])
  const move = (to) => other ? tell(frame.current?.contentWindow, { go: to }) : go(to)

  return (
    <>
      <div className="screen-label" ref={strip}>
        <span className="left">
          <select className="role" aria-label="Role" value={role ?? ''} onChange={(e) => move(e.target.value ? '/' + e.target.value : '/')}>
            <option value="">All roles</option>{ROLES.map((r) => <option key={r} value={r}>{NAMES[r]}</option>)}
          </select>
          <span className="where">{name}</span>
        </span>
        <span className="views" role="group" aria-label="View">
          {[['Desktop', Monitor], ['Mobile', Smartphone]].map(([v, I]) => <button key={v} type="button" aria-pressed={view === v} aria-label={v + ' view'} onClick={() => choose(v)}><I size={18} aria-hidden /><span>{v}</span></button>)}
        </span>
        <span className="right">
          {role && at.pathname !== '/login' && <button type="button" className="around" aria-label="Show me around" onClick={() => other ? tell(frame.current?.contentWindow, { tour: role }) : start(role)}><Compass size={18} aria-hidden /><span>Show me around</span></button>}
          <span className="concept">Concept design</span>
        </span>
      </div>
      {other ? <Frame key={view} view={view} name={name} src={here} w={w} h={h - 52} frame={frame} /> : <Outlet />}
    </>
  )
}

function Frame({ view, name, src, w, h, frame }) {
  const [first] = useState(src) // the frame moves by itself after this
  if (view === 'Mobile') return (
    <div className="stage"><div className="device" style={{ height: Math.max(480, Math.min(844, h - 56)) }}><iframe ref={frame} name="ais-view" src={first} title={`${name}, mobile view`} /></div></div>
  )
  const scale = w / WIDE
  return <div className="shrunk" style={{ height: h }}><iframe ref={frame} name="ais-view" src={first} title={`${name}, desktop view`} style={{ width: WIDE, height: h / scale, transform: `scale(${scale})` }} /></div>
}
