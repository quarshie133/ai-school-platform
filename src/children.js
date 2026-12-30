import raw from './data.json'
import { ama, days, kofi, timetable } from './data.js'
import { TEACHER } from './subjects.js'

const amaDay = timetable.map((r) => ({ time: r[0], subject: r[5], teacher: TEACHER[r[5]] ?? 'Ms. Abena Serwaa Owusu' }))
const kofiDay = raw.kofiDay.filter((r) => r[2]).map(([time, subject, teacher]) => ({ time, subject: { Mathematics: 'Math', 'English Language Arts': 'ELA' }[subject] ?? subject, teacher }))
export const CHILDREN = {
  Ama: { cls: '4th Grade', fee: 1550, average: '88.1', grade: 'B+', honor: true, present: '84 of 87', off: ['Tue 2 Feb'], results: ama, lessons: amaDay, teacher: 'Ms. Abena Serwaa Owusu', says: 'Ama reads widely and takes part in every lesson. She should practice speaking French at home.', head: 'A strong semester. Keep it up.' },
  Kofi: { cls: '8th Grade', fee: 1900, average: '86.9', grade: 'B+', gpa: true, present: '83 of 87', off: ['Wed 27 Jan', 'Thu 11 Feb'], results: kofi, lessons: kofiDay, teacher: 'Mr. Selorm Agbeko', says: 'Kofi is strong in Math and Technology. He should read more in French.', head: 'Good work. Aim higher next quarter.' },
}
export const schoolDays = days.map((d) => d.label)
