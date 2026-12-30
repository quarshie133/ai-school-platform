# Screens

The screens for the American International School, Ghana (AIS) pitch, in flow order. Each is a page in the React app; `/screens` in the app links to all of them. The file names below are the first HTML versions in `screens/`.

All people, amounts and dates come from [sample-data.md](sample-data.md). Every screen shows its user role, its name and "Concept design".

## Admin (desktop, 1440 px)

| File | Screen | Shows | Status |
|---|---|---|---|
| admin-01-login | Login | one sign-in for all six roles (`/login?role=teacher`); the building fills the screen | Ready for review |
| admin-02-dashboard | Dashboard | total students, attendance today, fees collected and outstanding, upcoming events, recent activity | Ready for review |
| admin-03-students | Students | list with search and filter by class and fees | Ready for review |
| admin-03-students-states | Students: loading, empty and error | the three states other screens follow | Ready for review |
| admin-04-student-profile | Student profile | bio, guardians, class, attendance, results, fee history | Ready for review |
| `/admin/students/card` | Student ID card | picture, grade, admission number, QR code; print, stop, make a new one | Ready for review |
| admin-05-admissions | Admissions | new student form | Ready for review |
| admin-06-staff | Staff | staff list | Ready for review |
| admin-07-staff-profile | Staff profile | role, contacts, classes and subjects | Ready for review |
| admin-08-classes | Classes and subjects | class list by division, homeroom teacher, subject allocation | Ready for review |
| admin-09-fee-structure | Fees: structure | tuition and capital levy per division | Ready for review |
| admin-10-record-payment | Fees: record payment | cash, MoMo or bank, with the receipt | Ready for review |
| admin-11-balances | Fees: outstanding balances | who owes and how much | Ready for review |
| admin-12-report-card | Results: report card | Classic, Modern or Compact layout; both quarters, semester mark, letter grade, honor roll, homeroom teacher’s and Head of School’s remarks | Ready for review |
| admin-13-timetable | Timetable | week view for one class | Ready for review |
| admin-14-announcements | Announcements and SMS | write, choose who gets it, see what was sent | Ready for review |
| admin-15-settings | Settings | school profile, quarters, grading scales | Ready for review |

## Finance (desktop and phone)

Mr. Daniel Tetteh Quaye sees fees pages only.

| Page | Screen | Shows | Status |
|---|---|---|---|
| `/finance` | Today | received today, how families paid, today's payments | Ready for review |
| `/finance/record` | Take payment | any student with a balance, the receipt and the SMS | Ready for review |
| `/finance/slips` | Bank slips | slips sent by parents, to confirm or send back | Ready for review |
| `/finance/balances` | Balances | who owes and how much | Ready for review |
| `/finance/fees` | Fee structure | tuition and capital levy per division | Ready for review |

## Gate (phone, tablet and desktop)

| Page | Screen | Shows | Status |
|---|---|---|---|
| `/gate` | Check in | scan or type a card, the student's picture and time, the parent's SMS, offline queue | Ready for review |
| `/gate/today` | Arrivals | who is in and who is not here yet | Ready for review |

## Teacher (desktop and tablet)

| File | Screen | Shows | Status |
|---|---|---|---|
| teacher-01-dashboard | Dashboard | my classes today | Ready for review |
| teacher-02-attendance | Take attendance | one tap per student | Ready for review |
| teacher-03-scores | Enter scores | classwork, homework, quiz and project; the quarter exam comes later | Ready for review |
| teacher-03-scores-states | Enter scores: loading, empty and error | the three states | Ready for review |
| teacher-04-class-report | Class report | how the class did | Ready for review |
| `/teacher/notes` | Lesson notes | quarter, week, class and subject, then a draft to edit, save and print | Ready for review |
| `/teacher/homework` | Homework | set homework, see how many have handed it in, edit or delete; the class's parents see it | Ready for review |
| `/teacher/messages` | Messages | conversations with parents | Ready for review |

## Parent (phone and desktop)

| File | Screen | Shows | Status |
|---|---|---|---|
| parent-01-home | Home | attendance, lessons today, homework, latest results, fee balance | Ready for review |
| parent-02-pay-fees | Pay fees | MoMo, card, or bank with a photo of the slip | Ready for review |
| parent-02-pay-fees-states | Pay fees: waiting, paid and failed | after tapping Pay | Ready for review |
| parent-03-report-card | Report card | the semester report | Ready for review |
| parent-04-announcements | Announcements | messages from the school | Ready for review |
| `/parent/messages` | Messages | one conversation per child with the homeroom teacher | Ready for review |

## Student (phone and desktop)

| Page | Screen | Shows | Status |
|---|---|---|---|
| `/student` | Today | lessons, homework to tick off, coming up | Ready for review |
| `/student/results` | Report card | Kofi's own semester report | Ready for review |
| `/student/helper` | Study helper | next lesson, homework, explain a topic, quiz me; sample answers | Ready for review |
| `/student/card` | ID card | Kofi's own card | Ready for review |
| `/student/news` | Announcements | messages from the school | Ready for review |

## On every screen

- **Demo strip:** the bar on top picks the role and switches between Desktop and Mobile. It is not part of the product. The view that doesn't match your screen opens in a frame of its real width (390 or 1280 px).
- **Find:** the search button, or Ctrl K. It finds people and pages for that role.
- **What's new:** the bell. The yellow dot goes away once it is opened.
- **Menu:** on the left on a desktop, on top on a tablet, at the bottom on a phone. Admin's less used pages sit behind More on small screens.
- **Simulated:** AI, SMS, payments and the card scanner carry a "Simulated" label.
- **Demo clock:** one clock for all roles, from 8:20 am, a minute further with each action.
- Payments, check-ins, stopped cards, lesson notes, messages, set homework and ticked homework are kept while the browser tab is open, so what one role does shows up for the other. "Start the demo over" on the start page clears it.

## Left out of this brief

Real scanning, real payments, real SMS and a live AI. The school's own photos, crest file, bank details and lesson note template are still to come.
