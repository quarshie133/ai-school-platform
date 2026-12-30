import { useKept } from './store.js'
import { classes } from './data.js'

/* Simulated AI drafts for lesson notes. Two per subject, used in turn by week. The first math one is the full sample in docs/sample-data.md. */
export const FIELDS = [['strand', 'Strand'], ['sub', 'Sub-strand'], ['standard', 'Content standard and indicator codes'], ['can', 'Performance indicator'], ['skills', 'Core competencies'], ['words', 'Keywords'], ['tools', 'Resources'], ['starter', 'Phase 1: Starter (10 min)'], ['main', 'Phase 2: Main (40 min)'], ['end', 'Phase 3: Reflection (10 min)'], ['check', 'Assessment']]
export const TEACHES = { '4th Grade': ['English Language Arts', 'Mathematics', 'Science', 'Social Studies', 'Bible'], '5th Grade': ['Social Studies'] }
const D = (strand, sub, can, skills, words, tools, starter, main, end, check) => ({ strand, sub, standard: 'To confirm: copy from the standards AIS uses', can, skills, words, tools, starter, main, end, check })
const THINK = 'Critical thinking and problem solving; communication and collaboration'
const DRAFTS = {
  '4th Grade Mathematics': [
    D('Number', 'Fractions', 'Learners can find fractions equal to one half and one third using paper strips', THINK, 'fraction, equivalent, numerator, denominator', 'Paper strips, crayons, fraction chart', 'Learners fold a paper strip into two equal parts and name each part.', 'In groups of four or five, learners fold equal strips into halves, quarters and eighths, line them up, and record which parts match: 1/2 = 2/4 = 4/8. They repeat with thirds and sixths: 1/3 = 2/6.', 'Learners tell a partner one pair of equal fractions and how they know.', 'Complete: 1/2 = ?/4, 1/2 = ?/8, 1/3 = ?/6. Answers: 2, 4, 2.'),
    D('Number', 'Comparing fractions', 'Learners can compare two fractions with the same denominator and say which is greater', THINK, 'greater than, less than, denominator, compare', 'Fraction cards, number line, chalk', 'Learners stand on a chalk number line to show 1/4, 2/4 and 3/4.', 'In pairs, learners turn over two fraction cards with the same denominator, place them on the number line, and write the pair with < or >.', 'Learners finish the sentence: "The bigger fraction is … because …"', 'Write < or >: 2/6 and 5/6, 7/8 and 3/8. Answers: <, >.'),
  ],
  '4th Grade English Language Arts': [
    D('Reading', 'Main idea and details', 'Learners can name the main idea of a short text and give two details that support it', 'Communication; critical thinking', 'main idea, detail, support, paragraph', 'Class reader, sticky notes', 'Learners read three sentences and choose the best title for them.', 'Learners read one page in pairs, write the main idea on one note and two details on others, then swap with another pair and check.', 'Learners share one detail that did not fit the main idea.', 'Read a new paragraph. Write its main idea in one sentence and list two details.'),
    D('Writing', 'Opinion paragraphs', 'Learners can write a paragraph that gives an opinion and two reasons', 'Communication; creativity', 'opinion, reason, because, conclusion', 'Exercise books, sentence starters', 'Learners move to one side of the room to show whether recess should be longer.', 'Learners plan with a box for the opinion and two boxes for reasons, then write a paragraph and read it to a partner.', 'Learners underline their strongest reason.', 'The paragraph has one opinion, two reasons and a closing sentence.'),
  ],
  '4th Grade Science': [
    D('Living things', 'Parts of a plant', 'Learners can name the parts of a flowering plant and say what each part does', THINK, 'root, stem, leaf, flower, seed', 'Real plants, hand lenses, drawing paper', 'Learners look at a plant and name every part they already know.', 'In groups, learners study a plant with a hand lens, draw it, label the parts, and match each part to its job.', 'Learners explain what would happen to a plant with no roots.', 'Label a plain diagram with five parts and write the job of any two.'),
    D('Living things', 'Food chains', 'Learners can put living things in order to show how energy moves in a food chain', THINK, 'producer, consumer, energy, food chain', 'Picture cards of grass, grasshopper, frog and snake', 'Learners say what they ate this morning and where it came from.', 'In groups, learners order the picture cards, add arrows, and predict what changes if the frogs disappear.', 'Learners name one producer near the school.', 'Draw a food chain with one producer and two consumers.'),
  ],
  '4th Grade Social Studies': [
    D('Places', 'Regions of Ghana', 'Learners can find five regions on a map of Ghana and name their capitals', THINK, 'region, capital, map, border', 'Blank maps, atlas, colored pencils', 'Learners name a town where they have family and find it on the wall map.', 'In pairs, learners color five regions on a blank map, label the capitals, and ask each other questions about the map.', 'Learners share one thing they know about a region they have never visited.', 'Match five regions to their capitals: Greater Accra, Ashanti, Northern, Volta and Western.'),
    D('People', 'Community helpers', 'Learners can describe three people who serve the community and how each helps', 'Citizenship; communication', 'community, service, responsibility', 'Picture cards, chart paper', 'Learners act out a job while others guess it.', 'In groups, learners choose three helpers, write how each one serves, and plan two questions for a visitor.', 'Learners say one way they can help at home this week.', 'Write two sentences about one community helper.'),
  ],
  '4th Grade Bible': [
    D('New Testament', 'The Good Samaritan', 'Learners can retell the story in Luke 10:25-37 and say what it means to be a good neighbor', 'Personal development; communication', 'neighbor, mercy, compassion', 'Bibles, role cards', 'Learners share a time someone helped them.', 'Learners read the story, act it out in groups, and compare what each traveller did.', 'Learners choose one kind thing to do before Friday.', 'Answer in two sentences: who was the good neighbor, and why?'),
    D('Old Testament', 'David’s courage', 'Learners can retell the story in 1 Samuel 17 and explain where David found courage', 'Personal development; communication', 'courage, faith, trust', 'Bibles, drawing paper', 'Learners finish the sentence: "I was brave when …"', 'Learners read the story in turns, draw it in four boxes, and write one sentence under each box.', 'Learners share a problem that needs courage today.', 'Put five events from the story in the right order.'),
  ],
  '5th Grade Social Studies': [
    D('Our past', 'Independence', 'Learners can explain how Ghana became independent on 6 March 1957', 'Citizenship; critical thinking', 'independence, colony, nation, leader', 'Timeline strips, pictures', 'Learners say what they do on Independence Day.', 'In groups, learners put six events on a timeline and explain one of them to the class.', 'Learners finish the sentence: "Independence matters because …"', 'Write three sentences about 6 March 1957.'),
    D('Our economy', 'Goods and trade', 'Learners can name goods that Ghana sells to other countries and say why countries trade', THINK, 'goods, export, import, trade', 'World map, picture cards of cocoa, gold and timber', 'Learners check where three things in the classroom were made.', 'In groups, learners trade picture cards to get what they need, then record what they gave and got.', 'Learners say which trade was hardest and why.', 'Name two exports from Ghana and one import.'),
  ],
}

const day = (y, m, d) => new Date(Date.UTC(y, m, d))
const run = (start, n, skip = []) => { const list = []; for (let i = 0; list.length < n; i++) { const d = new Date(start.getTime() + i * 7 * 864e5); if (!skip.includes(i)) list.push(d) } return list }
// The Monday of each school week. The Easter break is left out of Quarter 4.
const WEEKS = { 'Quarter 1': run(day(2026, 7, 10), 10), 'Quarter 2': run(day(2026, 9, 19), 9), 'Quarter 3': run(day(2027, 0, 11), 10), 'Quarter 4': run(day(2027, 2, 22), 10, [1]) }
export const QUARTERS = Object.keys(WEEKS)
export const weeksIn = (q) => WEEKS[q].length
export const weekOf = (q, w) => (q === 'Quarter 3' && w === 1 ? 'Tuesday 12 January 2027' : WEEKS[q][w - 1].toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).replace(',', ''))
export const sizeOf = (cls) => classes.find((c) => c.name === cls).students
export const draftFor = (cls, subject, week) => DRAFTS[`${cls} ${subject}`][(week + 1) % 2]

const NONE = {}
export const useNotes = () => useKept('notes', NONE)
