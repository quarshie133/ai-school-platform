import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation, useMatches } from 'react-router-dom'
import { Bell, CalendarCheck, CalendarDays, Compass, GraduationCap, House, LayoutDashboard, Newspaper, PenLine, School, Settings, UserPlus, Users, UsersRound, Wallet } from 'lucide-react'
import { useTour, TourOffer } from './Tour.jsx'
import { Avatar } from './Ui.jsx'

const NAV = {
  admin: [['Dashboard', '/admin', LayoutDashboard], ['Students', '/admin/students', Users], ['Admissions', '/admin/admissions', UserPlus], ['Staff', '/admin/staff', UsersRound], ['Classes', '/admin/classes', School], ['Fees', '/admin/fees', Wallet], ['Results', '/admin/results', GraduationCap], ['Timetable', '/admin/timetable', CalendarDays], ['Announcements', '/admin/announcements', Bell], ['Settings', '/admin/settings', Settings]],
  teacher: [['Dashboard', '/teacher', LayoutDashboard], ['Attendance', '/teacher/attendance', CalendarCheck], ['Scores', '/teacher/scores', PenLine], ['Class report', '/teacher/report', GraduationCap]],
  parent: [['Home', '/parent', House], ['Fees', '/parent/fees', Wallet], ['Results', '/parent/results', GraduationCap], ['News', '/parent/news', Newspaper]],
}
const ME = { admin: ['Mr. Samuel Nii Laryea', 'Head of School'], teacher: ['Ms. Abena Serwaa Owusu', 'Homeroom teacher, 4th Grade'] }
const ROLE = { admin: 'Admin', teacher: 'Teacher', parent: 'Parent' }

function Label({ role }) {
  const { start } = useTour()
  const name = useMatches().at(-1)?.handle ?? ''
  const { pathname } = useLocation()
  useEffect(() => { document.title = `${ROLE[role]}: ${name}, AIS`; scrollTo(0, 0); document.querySelector('.nav a.active')?.scrollIntoView({ inline: 'center', block: 'nearest' }) }, [role, name, pathname])
  return (
    <div className="screen-label">
      <span><Link to="/" className="switch" aria-label={`${ROLE[role]}. Switch to another role`}><b>{ROLE[role]}</b></Link><span className="where">{name}</span></span>
      <span className="right"><button type="button" className="around" onClick={() => start(role)}><Compass size={18} aria-hidden />Show me around</button><span className="concept">Concept design</span></span>
    </div>
  )
}

const Items = ({ role }) => NAV[role].map(([name, to, Icon]) => (
  <NavLink key={to} to={to} end={to.split('/').length === 2} title={name}><Icon size={20} aria-hidden /><span>{name}</span></NavLink>
))

export function Desk({ role }) {
  const [me, job] = ME[role]
  return (
    <>
      <Label role={role} />
      <div className={`app ${role}`}>
        <aside className="side">
          <p className="school">American International School, Ghana</p>
          <nav className="nav" aria-label="Main" data-tour="nav"><Items role={role} /></nav>
          <div className="me"><Avatar name={me} size={40} /><div><p>{me}</p><p className="label">{job}</p></div></div>
        </aside>
        <main className="main"><Outlet /></main>
      </div>
      <TourOffer role={role} />
    </>
  )
}

export function Phone() {
  return (
    <div className="stage">
      <Label role="parent" />
      <div className="phone">
        <main><Outlet /></main>
        <nav className="tabs" aria-label="Main" data-tour="nav"><Items role="parent" /></nav>
      </div>
      <TourOffer role="parent" />
    </div>
  )
}
