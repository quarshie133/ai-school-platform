import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Bell, BookOpenCheck, CalendarCheck, CalendarDays, ClipboardList, Ellipsis, FileCheck, GraduationCap, House, IdCard, LayoutDashboard, LogOut, Megaphone, MessageCircle, Newspaper, NotebookPen, PenLine, Receipt, ScanLine, School, Search, Settings, Sparkles, UserPlus, Users, UsersRound, Wallet } from 'lucide-react'
import { TourOffer } from './Tour.jsx'
import { Avatar } from './Ui.jsx'
import { Alerts, useAlerts } from './Alerts.jsx'
import { Find } from './Find.jsx'
import { Sheet } from './Sheet.jsx'
import { useMessages } from '../messages.js'
import { useGate, useSchool } from '../school.js'

// `short` is for the phone. `more` items sit behind the More button on small screens.
export const NAV = {
  admin: [
    { name: 'Dashboard', short: 'Home', to: '/admin', Icon: LayoutDashboard },
    { name: 'Students', to: '/admin/students', Icon: Users, group: 'People' }, { name: 'Admissions', to: '/admin/admissions', Icon: UserPlus, more: true }, { name: 'Staff', to: '/admin/staff', Icon: UsersRound, more: true },
    { name: 'Classes', to: '/admin/classes', Icon: School, group: 'Learning', more: true }, { name: 'Timetable', to: '/admin/timetable', Icon: CalendarDays, more: true }, { name: 'Results', to: '/admin/results', Icon: GraduationCap, more: true },
    { name: 'Fees', to: '/admin/fees', Icon: Wallet, group: 'School' }, { name: 'Announcements', short: 'Tell', to: '/admin/announcements', Icon: Megaphone }, { name: 'Settings', to: '/admin/settings', Icon: Settings, more: true },
  ],
  finance: [{ name: 'Today', to: '/finance', Icon: LayoutDashboard }, { name: 'Take payment', short: 'Take', to: '/finance/record', Icon: Receipt }, { name: 'Bank slips', short: 'Slips', to: '/finance/slips', Icon: FileCheck }, { name: 'Balances', short: 'Owed', to: '/finance/balances', Icon: Wallet }, { name: 'Fee structure', short: 'Fees', to: '/finance/fees', Icon: ClipboardList }],
  gate: [{ name: 'Check in', to: '/gate', Icon: ScanLine }, { name: 'Arrivals', to: '/gate/today', Icon: UsersRound }],
  teacher: [{ name: 'Dashboard', short: 'Home', to: '/teacher', Icon: LayoutDashboard }, { name: 'Attendance', short: 'Register', to: '/teacher/attendance', Icon: CalendarCheck }, { name: 'Scores', to: '/teacher/scores', Icon: PenLine }, { name: 'Lesson notes', short: 'Notes', to: '/teacher/notes', Icon: NotebookPen }, { name: 'Homework', to: '/teacher/homework', Icon: BookOpenCheck, more: true }, { name: 'Class report', to: '/teacher/report', Icon: GraduationCap, more: true }, { name: 'Messages', short: 'Chat', to: '/teacher/messages', Icon: MessageCircle }],
  parent: [{ name: 'Home', to: '/parent', Icon: House }, { name: 'Fees', to: '/parent/fees', Icon: Wallet }, { name: 'Results', to: '/parent/results', Icon: GraduationCap }, { name: 'News', to: '/parent/news', Icon: Newspaper }, { name: 'Messages', short: 'Chat', to: '/parent/messages', Icon: MessageCircle }],
  student: [{ name: 'Today', to: '/student', Icon: House }, { name: 'Results', to: '/student/results', Icon: GraduationCap }, { name: 'Study helper', short: 'Helper', to: '/student/helper', Icon: Sparkles }, { name: 'My card', short: 'Card', to: '/student/card', Icon: IdCard }, { name: 'News', to: '/student/news', Icon: Newspaper }],
}
const ME = { admin: ['Mr. Samuel Nii Laryea', 'Head of School'], finance: ['Mr. Daniel Tetteh Quaye', 'Head of Finance'], gate: ['Mr. Alhassan Yakubu', 'Gate and security'], teacher: ['Ms. Abena Serwaa Owusu', 'Homeroom teacher, 4th Grade'], parent: ['Mrs. Akosua Frimpong', 'Ama and Kofi’s mother'], student: ['Kofi Frimpong', '8th Grade'] }

const Item = ({ item: { name, short, to, Icon, more }, badge }) => (
  <NavLink to={to} end={to.split('/').length === 2} className={({ isActive }) => (isActive ? 'active' : '') + (more ? ' extra' : '')} aria-label={badge ? `${name}, ${badge} new` : name}>
    <Icon size={20} aria-hidden /><span className="long">{name}</span><span className="short">{short ?? name}</span>{badge > 0 && <i className="badge">{badge}</i>}
  </NavLink>
)

export function Desk({ role }) {
  const [me, job] = ME[role]
  const { pathname } = useLocation()
  const [open, setOpen] = useState(null) // find, alerts or more
  const { unread } = useMessages(role)
  const alerts = useAlerts(role)
  const extras = NAV[role].filter((x) => x.more)
  const inMore = extras.some((x) => pathname.startsWith(x.to))
  const slips = useSchool().waiting.length, queued = useGate().queue.length
  const badge = (x) => ({ '/finance/slips': slips, '/gate/today': queued })[x.to] ?? (x.Icon === MessageCircle ? unread : 0)
  const close = () => setOpen(null)

  useEffect(() => { setOpen(null) }, [pathname])
  useEffect(() => {
    const key = (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOpen('find') } }
    addEventListener('keydown', key)
    return () => removeEventListener('keydown', key)
  }, [])

  return (
    <>
      <div className={`app ${role}`}>
        <aside className="side">
          <div className="bar">
            <p className="school"><span className="long">American International School, Ghana</span><span className="short">AIS</span></p>
            <button type="button" className="finder" data-tour="find" onClick={(e) => { e.currentTarget.focus(); setOpen('find') }} aria-label="Find"><Search size={20} aria-hidden /><span>Find</span></button>
            <button type="button" className="round bell" data-tour="alerts" onClick={() => { setOpen('alerts'); alerts.markSeen() }} aria-label={alerts.fresh ? 'What’s new, unread' : 'What’s new'}><Bell size={20} aria-hidden />{alerts.fresh && <i className="ping" />}</button>
            <button type="button" className="mini" onClick={() => setOpen('more')} aria-label="You and sign out"><Avatar name={me} size={44} /></button>
          </div>
          <nav className="nav" aria-label="Main" data-tour="nav">
            {NAV[role].map((x) => <span className="slot" key={x.to}>{x.group && <span className="group">{x.group}</span>}<Item item={x} badge={badge(x)} /></span>)}
            {extras.length > 0 && <button type="button" className={inMore ? 'more active' : 'more'} onClick={() => setOpen('more')}><Ellipsis size={20} aria-hidden /><span>More</span></button>}
          </nav>
          <div className="me"><Avatar name={me} size={40} /><div className="grow"><p>{me}</p><p className="label">{job}</p></div><Link className="round" to={`/login?role=${role}`} aria-label="Sign out" title="Sign out"><LogOut size={18} aria-hidden /></Link></div>
        </aside>
        <main className="main">{NAV[role][0].to === pathname && <TourOffer role={role} />}<Outlet /></main>
      </div>
      {open === 'find' && <Find role={role} onClose={close} />}
      {open === 'alerts' && <Alerts list={alerts.list} onClose={close} />}
      {open === 'more' && (
        <Sheet title={extras.length ? 'More' : 'You'} onClose={close}>
          {extras.length > 0 && <nav className="morelist" aria-label="More">{extras.map((x) => <NavLink key={x.to} to={x.to}><span className="tour-icon"><x.Icon size={24} aria-hidden /></span>{x.name}</NavLink>)}</nav>}
          <div className="who"><Avatar name={me} size={56} /><div><p>{me}</p><p className="label">{job}</p></div></div>
          <Link className="btn quiet" to={`/login?role=${role}`}><LogOut size={24} aria-hidden />Sign out</Link>
        </Sheet>
      )}
    </>
  )
}
