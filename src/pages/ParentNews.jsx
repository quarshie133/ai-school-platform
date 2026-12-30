import { events, news } from '../data.js'

const PHOTO = [['/photos/field.webp', 'Students lined up on the school field'], ['/photos/drawing.webp', 'A student drawing with a pencil'], null]
export default function ParentNews() {
  return (
    <>
      <h1>News</h1>
      <div className="stories">{news.map(([date, title, text], i) => <article className="story" key={title}>{PHOTO[i] && <img src={PHOTO[i][0]} alt={PHOTO[i][1]} />}<div><p className="label">{date}</p><h2>{title}</h2><p>{text}</p></div></article>)}</div>
      <section><h2>Coming up</h2><ol className="leaves">{events.map((e) => <li key={e.title}><span className="leaf"><small>{e.month}</small><b>{e.day}</b></span><p>{e.title}</p></li>)}</ol></section>
    </>
  )
}
