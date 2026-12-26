import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, Link, Outlet, RouterProvider } from 'react-router-dom'
import './styles.css'
import './app.css'
import { TourProvider } from './components/Tour.jsx'
import { ToastProvider } from './components/Ui.jsx'
import { Desk, Phone } from './components/Shell.jsx'
import Start from './pages/Start.jsx'
import Login from './pages/Login.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'
import Students from './pages/Students.jsx'
import StudentStates from './pages/StudentStates.jsx'
import StudentProfile from './pages/StudentProfile.jsx'
import Admissions from './pages/Admissions.jsx'
import Staff from './pages/Staff.jsx'
import StaffProfile from './pages/StaffProfile.jsx'
import Classes from './pages/Classes.jsx'
import FeeStructure from './pages/FeeStructure.jsx'
import RecordPayment from './pages/RecordPayment.jsx'
import Balances from './pages/Balances.jsx'
import ReportCard from './pages/ReportCard.jsx'
import Timetable from './pages/Timetable.jsx'
import Announcements from './pages/Announcements.jsx'
import Settings from './pages/Settings.jsx'
import TeacherDashboard from './pages/TeacherDashboard.jsx'
import Attendance from './pages/Attendance.jsx'
import Scores from './pages/Scores.jsx'
import ScoreStates from './pages/ScoreStates.jsx'
import ClassReport from './pages/ClassReport.jsx'
import ParentHome from './pages/ParentHome.jsx'
import PayFees from './pages/PayFees.jsx'
import ParentResults from './pages/ParentResults.jsx'
import ParentNews from './pages/ParentNews.jsx'

// handle is the screen name shown in the strip at the top.
const page = (path, handle, Page) => ({ path, handle, element: <Page /> })
const ADMIN = [page('/admin', 'Dashboard', AdminDashboard), page('/admin/students', 'Students', Students), page('/admin/students/states', 'Students: loading, empty and error', StudentStates), page('/admin/students/ama', 'Student profile', StudentProfile), page('/admin/admissions', 'New student', Admissions), page('/admin/staff', 'Staff', Staff), page('/admin/staff/owusu', 'Staff profile', StaffProfile), page('/admin/classes', 'Classes and subjects', Classes), page('/admin/fees', 'Fees: structure', FeeStructure), page('/admin/fees/record', 'Fees: take payment', RecordPayment), page('/admin/fees/balances', 'Fees: balances', Balances), page('/admin/results', 'Report card', ReportCard), page('/admin/timetable', 'Timetable', Timetable), page('/admin/announcements', 'Announcements and SMS', Announcements), page('/admin/settings', 'Settings', Settings)]
const TEACHER = [page('/teacher', 'Dashboard', TeacherDashboard), page('/teacher/attendance', 'Attendance', Attendance), page('/teacher/scores', 'Enter scores', Scores), page('/teacher/scores/states', 'Scores: loading, empty and error', ScoreStates), page('/teacher/report', 'Class report', ClassReport)]
const PARENT = [page('/parent', 'Home', ParentHome), page('/parent/fees', 'Pay fees', PayFees), page('/parent/results', 'Report card', ParentResults), page('/parent/news', 'Announcements', ParentNews)]
const EXTRA = [['/parent/fees?step=waiting', 'Pay fees: waiting'], ['/parent/fees?step=paid', 'Pay fees: paid'], ['/parent/fees?step=failed', 'Pay fees: failed']]

function Screens() {
  const list = (title, items) => <section><h2>{title}</h2><ul className="rows">{items.map(([to, name]) => <li key={to}><Link to={to}>{name}</Link></li>)}</ul></section>
  const of = (r) => r.map((x) => [x.path, x.handle])
  return <><div className="screen-label"><span><Link to="/" className="switch"><b>All roles</b></Link>Screens</span><span>Concept design</span></div><main className="main index"><h1>All screens</h1>{list('Admin', [['/login', 'Login'], ...of(ADMIN)])}{list('Teacher', of(TEACHER))}{list('Parent', [...of(PARENT), ...EXTRA])}</main></>
}
const Lost = () => <><div className="screen-label"><span><b>AIS</b>Not found</span><span>Concept design</span></div><main className="main"><h1>This page doesn’t exist</h1><Link className="btn" style={{ alignSelf: 'start' }} to="/">Go to the start</Link></main></>
const Root = () => <ToastProvider><TourProvider><Outlet /></TourProvider></ToastProvider>

const router = createBrowserRouter([{ element: <Root />, children: [
  { path: '/', element: <Start /> }, { path: '/login', element: <Login /> }, { path: '/screens', element: <Screens /> },
  { element: <Desk role="admin" />, children: ADMIN }, { element: <Desk role="teacher" />, children: TEACHER }, { element: <Phone />, children: PARENT },
  { path: '*', element: <Lost /> },
] }])
createRoot(document.getElementById('root')).render(<StrictMode><RouterProvider router={router} /></StrictMode>)
