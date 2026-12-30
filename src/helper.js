import { CHILDREN } from './children.js'
import { clockText, minutes } from './clock.js'

/* Kofi's study helper. Every answer is written in advance: a concept, not a live AI.
   A choice is [words on the button, name of the next step]. It gives hints, never finished homework. */
const MENU = [['My next lesson', 'next'], ['My homework', 'homework'], ['Explain a topic', 'explain'], ['Quiz me', 'quiz']]
const BACK = [['Quiz me on this', 'quiz'], ['Something else', 'menu']]
// Lesson times are written '1:15–2:15'. School runs from 8 to 3.
const at = (t) => { const h = parseInt(t, 10); return minutes(`${t} ${h > 7 && h < 12 ? 'am' : 'pm'}`) }
const DAY = CHILDREN.Kofi.lessons.map((l) => ({ ...l, from: at(l.time.split('–')[0]), to: at(l.time.split('–')[1]) }))
function nextLesson(now) {
  const next = DAY.find((l) => l.from > now), last = DAY[DAY.length - 1]
  if (next) return `Your next lesson is ${next.subject === 'ELA' ? 'English Language Arts' : next.subject} with ${next.teacher}, today at ${clockText(next.from)}.`
  return `${now < last.to ? `${last.subject} is your last lesson today.` : 'School is over for today.'} Your next lesson is Math with Mr. Selorm Agbeko, on Monday 22 February at 8:00 am. Bring your five equations.`
}
export const STEPS = {
  menu: () => ['What do you need, Kofi?', MENU],
  next: ({ now }) => [nextLesson(now), [['Help me with equations', 'eq1'], ['My homework', 'homework']]],
  homework: ({ todo }) => todo.length
    ? [`You have ${todo.length} to hand in. ${todo.map((x) => `${x.subject}: ${x.task}, due ${x.due.replace(' 2027', '')}.`).join(' ')} I can help you start, but the answers must be yours.`, [...todo.map((x) => [`Start ${x.subject}`, x.subject === 'Science' ? 'heart1' : 'eq1']), ['Something else', 'menu']]]
    : ['You have done all your homework. Well done!', [['Quiz me', 'quiz'], ['Explain a topic', 'explain']]],
  explain: () => ['Which topic?', [['Solving equations', 'eq1'], ['The human heart', 'heart1'], ['Writing a letter', 'letter']]],
  eq1: () => ['Take 3x + 5 = 20. Start by getting 3x on its own. What can you take away from both sides?', [['5', 'eq2'], ['3', 'eq1no'], ['20', 'eq1no']]],
  eq1no: () => ['Not quite. Look at what is added to 3x. Taking that away leaves 3x by itself.', [['5', 'eq2'], ['Show me again', 'eq1']]],
  eq2: () => ['Yes. 20 take away 5 is 15, so 3x = 15. Now divide both sides by 3. What is x?', [['5', 'eq3'], ['12', 'eq2no'], ['18', 'eq2no']]],
  eq2no: () => ['Try again. 3x means 3 times x. Three times what makes 15?', [['5', 'eq3'], ['Show me again', 'eq1']]],
  eq3: () => ['Correct. Check it: 3 × 5 + 5 = 20. Now use the same two steps on your own five.', BACK],
  heart1: () => ['Your heart is a pump with four rooms. The two at the top are the atria. The two at the bottom are the ventricles. Which ones push blood out of the heart?', [['The ventricles', 'heart2'], ['The atria', 'heart1no']]],
  heart1no: () => ['The atria let blood in and pass it down. The rooms below them have thicker walls, so they can push hard.', [['The ventricles', 'heart2']]],
  heart2: () => ['Yes. The right ventricle sends blood to the lungs. The left one sends it to the whole body, so its wall is thickest. On your diagram, label the four rooms first, then draw the arrows.', BACK],
  letter: () => ['A friendly letter has five parts: the date, a greeting, the body, a closing and your name. Pick one thing that happened this week and tell your friend about it as if you were talking.', [['Explain another topic', 'explain'], ['Something else', 'menu']]],
  quiz: () => ['Three quick questions. Which subject?', [['Math', 'quiz:Math'], ['Science', 'quiz:Science']]],
}
export const QUIZ = {
  Math: [['What is x in x + 7 = 12?', ['5', '19', '7'], 0, 'Take 7 from both sides: 12 − 7 = 5.'], ['What is x in 4x = 24?', ['20', '6', '28'], 1, 'Divide both sides by 4: 24 ÷ 4 = 6.'], ['What is x in 2x − 3 = 11?', ['4', '14', '7'], 2, 'Add 3 to get 2x = 14, then divide by 2.']],
  Science: [['How many rooms does the human heart have?', ['Two', 'Four', 'Three'], 1, 'Two atria on top and two ventricles below.'], ['Where does the right side of the heart send blood?', ['To the lungs', 'To the legs', 'To the brain'], 0, 'It goes to the lungs to pick up oxygen.'], ['Which vessels carry blood away from the heart?', ['Veins', 'Nerves', 'Arteries'], 2, 'Arteries carry it away. Veins bring it back.']],
}
const WORDS = [[/next|lesson|class|monday|timetable/, 'next'], [/homework|hand in|due/, 'homework'], [/quiz|test/, 'quiz'], [/equation|solve|math|algebra|\dx/, 'eq1'], [/heart|science|blood/, 'heart1'], [/letter|write|writing|english/, 'letter'], [/explain|topic|teach/, 'explain']]
/** Typed words go to the closest ready-made answer, or null. */
export const guess = (text) => WORDS.find(([r]) => r.test(text.toLowerCase()))?.[1] ?? null
