import raw from './data.json'

// Everything here comes from docs/sample-data.md. Run scripts/data.py after changing it.
export const teacherOf = Object.fromEntries(raw.teachers)
export const classes = raw.classes.map(([name, students, present, absent, billed, collected, owed, debtors]) =>
  ({ name, students, present, absent, billed, collected, owed, debtors, teacher: teacherOf[name] }))
const sum = (k) => classes.reduce((t, c) => t + c[k], 0)
export const school = { name: 'Whole school', ...Object.fromEntries(['students', 'present', 'absent', 'billed', 'collected', 'owed', 'debtors'].map((k) => [k, sum(k)])) }
export const DIVISIONS = [
  { name: 'Pre-school', classes: ['Pre-K2', 'Pre-K3', 'Pre-K4'] },
  { name: 'Elementary', classes: ['Kindergarten', '1st Grade', '2nd Grade', '3rd Grade', '4th Grade', '5th Grade'] },
  { name: 'Middle School', classes: ['6th Grade', '7th Grade', '8th Grade'] },
  { name: 'High School', classes: ['9th Grade', '10th Grade', '11th Grade', '12th Grade'] },
]

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
// A dash in the table means school was closed to students that day.
export const days = raw.days.flatMap(([, week, ...n]) => {
  const five = n.slice(0, 5)
  const first = five.findIndex((x) => typeof x === 'number')
  const month = week.split(' ').pop()
  return five.flatMap((present, i) => typeof present === 'number' ? [{ week, weekday: WEEKDAYS[i], label: `${WEEKDAYS[i]} ${parseInt(week, 10) + i - first} ${month}`, present, absent: school.students - present }] : [])
})
export const weeks = [...new Set(days.map((d) => d.week))].map((week) => ({ week, days: days.filter((d) => d.week === week) }))
export const methods = raw.methods.map(([name, amount]) => ({ name, amount }))
export const students = raw.students.map(([id, name, cls, guardian, phone, present, balance]) => ({ id, name, cls, guardian, phone, present, balance }))
export const register = raw.register.map((r) => ({ name: r[0], scores: r.slice(1, 9), average: +r[10], grade: r[11] }))
export const staff = raw.staff.map(([id, name, role, works, phone, today]) => ({ id, name, role, works, phone, today }))
export const { payments, news, timetable, subjects, ama, kofi, sms, levels, debtors, terms } = raw
// AIS's own scale. `least` is the lowest whole percent for each letter.
export const scale = raw.scale.map(([letter, range, points]) => ({ letter, range, least: parseInt(range, 10), points }))
export const letterFor = (v) => scale.find((g) => Math.floor(v + 0.5) >= g.least).letter
export const pointsFor = (letter) => scale.find((g) => g.letter === letter).points
export const MEANING = { A: 'Understands the content', B: 'Mostly understands', C: 'Understands some', D: 'Understands very little', F: 'Does not understand yet' }
export const cedis = (n, dp = 0) => 'GH₵ ' + n.toLocaleString('en-GB', { minimumFractionDigits: dp, maximumFractionDigits: dp })
export const feeFor = (cls) => levels[DIVISIONS.findIndex((d) => d.classes.includes(cls))][3]

export const events = [
  { day: '1', month: 'Mar', title: 'IB assessments', icon: 'exam' },
  { day: '5', month: 'Mar', title: 'Ghana Day', icon: 'flag' },
  { day: '16', month: 'Mar', title: 'Quarter exams', icon: 'exam' },
  { day: '20', month: 'Mar', title: 'PTO meeting', icon: 'people' },
]
