import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Send } from 'lucide-react'
import { Avatar } from '../components/Ui.jsx'
import { useSchool } from '../school.js'
import { useMessages } from '../messages.js'

const QUICK = {
  parent: (n, here) => [here ? `Please ask ${n} to call me at break.` : `${n} is sick and will stay home today.`, `${n} will be late today.`, 'Can we meet this week?'],
  teacher: (n) => ['Thank you for telling me.', `${n} did well today.`, 'Can we meet this week?'],
}
const first = (n) => n.split(' ')[0]

export default function Messages({ role }) {
  const { threads, open, send } = useMessages(role)
  const { isIn } = useSchool()
  const [params, setParams] = useSearchParams()
  const [text, setText] = useState('')
  const end = useRef()
  const box = useRef()
  const t = threads.find((x) => x.child === params.get('child')) ?? threads[0]
  useEffect(() => { open(t) }) // looking at it is reading it
  useEffect(() => { end.current.scrollTop = end.current.scrollHeight }, [t.child, t.list.length])
  const post = (e) => { e.preventDefault(); if (text.trim()) { send(t.child, text.trim()); setText('') } }
  return (
    <>
      <h1>Messages</h1>
      <div className="chat">
        <div className="threads" role="group" aria-label="Conversations">{threads.map((x) => (
          <button key={x.child} type="button" aria-pressed={x === t} onClick={() => { setText(''); setParams({ child: x.child }, { replace: true }) }}>
            <Avatar name={x.who} size={48} /><span className="grow"><b>{x.who}</b><small>{role === 'parent' ? `${first(x.child)}, ${x.about}` : x.about}</small></span>{x.isNew && <i className="ping" />}
          </button>
        ))}</div>
        <section className="talk" aria-label={`Conversation with ${t.who}`}>
          <ol ref={end} aria-live="polite">{t.list.map((m, i) => <li key={i} data-mine={m.mine || undefined}><p className="bubble">{m.text}</p><small>{m.when}</small></li>)}</ol>
          <div className="quick" role="group" aria-label="Start from">{QUICK[role](first(t.child), isIn(t.child)).map((s) => <button key={s} type="button" onClick={() => { setText(s); box.current.focus() }}>{s}</button>)}</div>
          <form onSubmit={post}><label className="field grow"><input ref={box} value={text} onChange={(e) => setText(e.target.value)} aria-label={`Message to ${t.who}`} placeholder="Write a message" autoComplete="off" /></label><button className="btn" disabled={!text.trim()} aria-label="Send"><Send size={24} aria-hidden /></button></form>
        </section>
      </div>
    </>
  )
}
