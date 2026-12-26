# Screens

The screens for the American International School, Ghana (AIS) pitch, in flow order. Each is a page in the React app; `/screens` in the app links to all of them. The file names below are the first HTML versions in `screens/`.

All people, amounts and dates come from [sample-data.md](sample-data.md). Every screen shows its user role, its name and "Concept design".

## Admin (desktop, 1440 px)

| File | Screen | Shows | Status |
|---|---|---|---|
| admin-01-login | Login | sign in with email or phone, forgotten password | Ready for review |
| admin-02-dashboard | Dashboard | total students, attendance today, fees collected and outstanding, upcoming events, recent activity | Ready for review |
| admin-03-students | Students | list with search and filter by class and fees | Ready for review |
| admin-03-students-states | Students: loading, empty and error | the three states other screens follow | Ready for review |
| admin-04-student-profile | Student profile | bio, guardians, class, attendance, results, fee history | Ready for review |
| admin-05-admissions | Admissions | new student form | Ready for review |
| admin-06-staff | Staff | staff list | Ready for review |
| admin-07-staff-profile | Staff profile | role, contacts, classes and subjects | Ready for review |
| admin-08-classes | Classes and subjects | class list, class teacher, subject allocation | Ready for review |
| admin-09-fee-structure | Fees: structure | fees per class | Ready for review |
| admin-10-record-payment | Fees: record payment | cash, MoMo or bank, with the receipt | Ready for review |
| admin-11-balances | Fees: outstanding balances | who owes and how much | Ready for review |
| admin-12-report-card | Results: report card | class score, exam score, GES-style grade, position, teacher’s and headteacher’s remarks | Ready for review |
| admin-13-timetable | Timetable | week view for one class | Ready for review |
| admin-14-announcements | Announcements and SMS | write, choose who gets it, see what was sent | Ready for review |
| admin-15-settings | Settings | school profile, academic year and terms | Ready for review |

## Teacher (desktop and tablet)

| File | Screen | Shows | Status |
|---|---|---|---|
| teacher-01-dashboard | Dashboard | my classes today | Ready for review |
| teacher-02-attendance | Take attendance | one tap per student | Ready for review |
| teacher-03-scores | Enter scores | continuous assessment and exams | Ready for review |
| teacher-03-scores-states | Enter scores: loading, empty and error | the three states | Ready for review |
| teacher-04-class-report | Class report | how the class did | Ready for review |

## Parent (phone, 390 px)

| File | Screen | Shows | Status |
|---|---|---|---|
| parent-01-home | Home | attendance, latest results, fee balance | Ready for review |
| parent-02-pay-fees | Pay fees | MoMo payment | Ready for review |
| parent-02-pay-fees-states | Pay fees: waiting, paid and failed | after tapping Pay | Ready for review |
| parent-03-report-card | Report card | the term report | Ready for review |
| parent-04-announcements | Announcements | messages from the school | Ready for review |

## Left out of this brief

These were in the first plan but not in the new one: gate check-in, student ID card, AI lesson note and student portal. Their sample data is kept in case they return.
