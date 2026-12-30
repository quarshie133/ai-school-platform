import { useEffect, useRef, useState } from 'react'
import { RotateCcw, Send, Sparkles } from 'lucide-react'
import { Sim } from '../components/Ui.jsx'
import { guess, QUIZ, STEPS } from '../helper.js'
import { useHomework } from '../homework.js'
import { useClock } from '../clock.js'
import { useKept } from '../store.js'

const START = { log: [['ai', 'Hi Kofi. What do you need?']], picks: STEPS.menu({})[1], quiz: null }
export default function Helper() {
  const { list } = useHomework('Kofi')
  const [{ log, picks, quiz }, setChat] = useKept('helper', START)
  const now = useClock()
  const [text, setText] = useState('')
  const end = useRef()
  useEffect(() => { end.current.scrollTop = end.current.scrollHeight }, [log.length])

  const ask = (set, i) => ({ say: `Question ${i + 1} of 3. ${QUIZ[set][i][0]}`, picks: QUIZ[set][i][1].map((x, k) => [x, 'answer:' + k]) })
  const answer = (said, to) => {
    let lines, next = [], game = null
    if (to.startsWith('quiz:')) { const set = to.slice(5), q = ask(set, 0); lines = [q.say]; next = q.picks; game = { set, i: 0, score: 0 } }
    else if (to.startsWith('answer:') && quiz) {
      const [, , right, why] = QUIZ[quiz.set][quiz.i], ok = +to.slice(7) === right
      const score = quiz.score + ok, i = quiz.i + 1
      const told = `${ok ? 'Correct.' : `Not this time. It is ${QUIZ[quiz.set][quiz.i][1][right]}.`} ${why}`
      if (i < 3) { const q = ask(quiz.set, i); lines = [told, q.say]; next = q.picks; game = { ...quiz, i, score } }
      else { lines = [told, `You got ${score} of 3. ${score === 3 ? 'Full marks!' : 'Try again when you are ready.'}`]; next = [['Quiz me again', 'quiz'], ['Something else', 'menu']] }
    } else { const [say, p] = STEPS[to]({ now, todo: list.filter((x) => !x.done) }); lines = [say]; next = p }
    setChat((c) => ({ log: [...c.log, ['me', said], ...lines.map((l) => ['ai', l])], picks: next, quiz: game }))
  }
  const type = (e) => {
    e.preventDefault()
    const said = text.trim()
    if (!said) return
    setText('')
    const flat = (s) => s.toLowerCase().replace(/^x\s*=\s*/, '').replace(/[.!?]/g, '').trim()
    const to = picks.find(([p]) => flat(p) === flat(said))?.[1] ?? guess(said)
    if (to) answer(said, to)
    else setChat((c) => ({ ...c, log: [...c.log, ['me', said], ['ai', 'This is a concept with sample answers, so I can’t answer that yet. Try one of these.']], picks: c.quiz ? c.picks : STEPS.menu({})[1] }))
  }
  return (
    <>
      <header className="head"><h1>Study helper</h1><Sim>Simulated AI</Sim></header>
      <section className="talk helper" data-tour="helper" aria-label="Study helper">
        <ol ref={end} aria-live="polite">{log.map(([who, t], i) => <li key={i} data-mine={who === 'me' || undefined}>{who === 'ai' && log[i - 1]?.[0] !== 'ai' && <span className="spark"><Sparkles size={20} aria-hidden /></span>}<p className="bubble">{t}</p></li>)}</ol>
        <div className="quick" role="group" aria-label="Choose">{picks.map(([p, to]) => <button key={p + to} type="button" onClick={() => answer(p, to)}>{p}</button>)}</div>
        <form onSubmit={type}><label className="field grow"><input value={text} onChange={(e) => setText(e.target.value)} aria-label="Ask the helper" placeholder="Ask about school work" autoComplete="off" /></label><button className="btn" disabled={!text.trim()} aria-label="Send"><Send size={24} aria-hidden /></button></form>
      </section>
      <div className="head"><p className="soft">Sample answers. It gives hints, not finished homework.</p><button type="button" className="btn quiet small" onClick={() => setChat(START)}><RotateCcw size={20} aria-hidden />Start again</button></div>
    </>
  )
}
