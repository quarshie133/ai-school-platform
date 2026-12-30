import './older.js'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, Link, RouterProvider } from 'react-router-dom'
import './styles.css'
import './app.css'
import { TourProvider } from './components/Tour.jsx'
import { ToastProvider } from './components/Ui.jsx'
import { Desk } from './components/Shell.jsx'
import { Root } from './components/View.jsx'
import { startOver } from './store.js'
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
import Messages from './pages/Messages.jsx'
import StudentDay from './pages/StudentDay.jsx'
import FinanceHome from './pages/FinanceHome.jsx'
import Slips from './pages/Slips.jsx'
import Gate from './pages/Gate.jsx'
import GateToday from './pages/GateToday.jsx'
import HomeworkSet from './pages/HomeworkSet.jsx'
import Notes from './pages/Notes.jsx'
import Helper from './pages/Helper.jsx'
import { Cards, MyCard } from './pages/Cards.jsx'

// handle is the screen name shown in the strip at the top.
const page = (path, handle, Page) => ({ path, handle, element: <Page /> })
const ADMIN = [page('/admin', 'Dashboard', AdminDashboard), page('/admin/students', 'Students', Students), page('/admin/students/states', 'Students: loading, empty and error', StudentStates), page('/admin/students/ama', 'Student profile', StudentProfile), page('/admin/students/card', 'Student ID card', Cards), page('/admin/admissions', 'New student', Admissions), page('/admin/staff', 'Staff', Staff), page('/admin/staff/owusu', 'Staff profile', StaffProfile), page('/admin/classes', 'Classes and subjects', Classes), page('/admin/fees', 'Fees: structure', FeeStructure), page('/admin/fees/record', 'Fees: take payment', RecordPayment), page('/admin/fees/balances', 'Fees: balances', Balances), page('/admin/results', 'Report card', ReportCard), page('/admin/timetable', 'Timetable', Timetable), page('/admin/announcements', 'Announcements and SMS', Announcements), page('/admin/settings', 'Settings', Settings)]
const FINANCE = [page('/finance', 'Today', FinanceHome), page('/finance/record', 'Take payment', RecordPayment), page('/finance/slips', 'Bank slips', Slips), page('/finance/balances', 'Balances', Balances), page('/finance/fees', 'Fee structure', FeeStructure)]
const GATE = [page('/gate', 'Check in', Gate), page('/gate/today', 'Arrivals', GateToday)]
const TEACHER = [page('/teacher', 'Dashboard', TeacherDashboard), page('/teacher/attendance', 'Attendance', Attendance), page('/teacher/scores', 'Enter scores', Scores), page('/teacher/scores/states', 'Scores: loading, empty and error', ScoreStates), page('/teacher/notes', 'Lesson notes', Notes), page('/teacher/homework', 'Homework', HomeworkSet), page('/teacher/report', 'Class report', ClassReport), page('/teacher/messages', 'Messages', () => <Messages role="teacher" />)]
const PARENT = [page('/parent', 'Home', ParentHome), page('/parent/fees', 'Pay fees', PayFees), page('/parent/results', 'Report card', ParentResults), page('/parent/news', 'Announcements', ParentNews), page('/parent/messages', 'Messages', () => <Messages role="parent" />)]
const STUDENT = [page('/student', 'Today', StudentDay), page('/student/results', 'Report card', () => <ParentResults only="Kofi" />), page('/student/helper', 'Study helper', Helper), page('/student/card', 'ID card', MyCard), page('/student/news', 'Announcements', ParentNews)]
const EXTRA = [['/parent/fees?step=waiting', 'Pay fees: waiting'], ['/parent/fees?step=failed', 'Pay fees: failed']]

function Screens() {
  const list = (title, items) => <section><h2>{title}</h2><ul className="rows">{items.map(([to, name]) => <li key={to}><Link to={to}>{name}</Link></li>)}</ul></section>
  const of = (r) => r.map((x) => [x.path, x.handle])
  return <main className="main index"><h1>All screens</h1>{list('Admin', [['/login', 'Login'], ...of(ADMIN)])}{list('Finance', of(FINANCE))}{list('Teacher', of(TEACHER))}{list('Parent', [...of(PARENT), ...EXTRA])}{list('Student', of(STUDENT))}{list('Gate', of(GATE))}</main>
}
const Lost = () => <main className="main"><h1>This page doesn’t exist</h1><Link className="btn" style={{ alignSelf: 'start' }} to="/">Go to the start</Link></main>
// If a screen fails, say so and offer a clean start instead of a blank page.
const Broken = () => <main className="main"><h1>This screen didn’t open</h1><button type="button" className="btn" style={{ alignSelf: 'start' }} onClick={() => { startOver(); location.assign('/') }}>Start again</button></main>
const App = () => <ToastProvider><TourProvider><Root /></TourProvider></ToastProvider>

const router = createBrowserRouter([{ element: <App />, errorElement: <Broken />, children: [
  { path: '/', handle: 'Start', element: <Start /> }, { path: '/login', handle: 'Login', element: <Login /> }, { path: '/screens', handle: 'All screens', element: <Screens /> },
  { element: <Desk role="admin" />, children: ADMIN }, { element: <Desk role="finance" />, children: FINANCE }, { element: <Desk role="gate" />, children: GATE }, { element: <Desk role="teacher" />, children: TEACHER }, { element: <Desk role="parent" />, children: PARENT }, { element: <Desk role="student" />, children: STUDENT },
  { path: '*', handle: 'Not found', element: <Lost /> },
] }])
createRoot(document.getElementById('root')).render(<StrictMode><RouterProvider router={router} /></StrictMode>)
