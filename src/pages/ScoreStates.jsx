import { Soon } from '../components/Ui.jsx'

export default function ScoreStates() {
  return (
    <>
    <header className="head">
      <div><p className="soft">4th Grade, Quarter 3</p><h1>Science scores</h1></div></header>
    <section><h2>Loading</h2>
      <div className="stack g24" style={{ marginTop: '24px' }} aria-busy="true">
        <div style={{ display: 'flex', gap: '32px' }}><span className="bone" style={{ width: '180px' }}></span><span className="grow"></span><span className="bone" style={{ width: '72px' }}></span><span className="bone" style={{ width: '72px' }}></span><span className="bone" style={{ width: '72px' }}></span><span className="bone" style={{ width: '72px' }}></span></div>
        <div style={{ display: 'flex', gap: '32px' }}><span className="bone" style={{ width: '220px' }}></span><span className="grow"></span><span className="bone" style={{ width: '72px' }}></span><span className="bone" style={{ width: '72px' }}></span><span className="bone" style={{ width: '72px' }}></span><span className="bone" style={{ width: '72px' }}></span></div>
        <div style={{ display: 'flex', gap: '32px' }}><span className="bone" style={{ width: '160px' }}></span><span className="grow"></span><span className="bone" style={{ width: '72px' }}></span><span className="bone" style={{ width: '72px' }}></span><span className="bone" style={{ width: '72px' }}></span><span className="bone" style={{ width: '72px' }}></span></div>
        <div style={{ display: 'flex', gap: '32px' }}><span className="bone" style={{ width: '200px' }}></span><span className="grow"></span><span className="bone" style={{ width: '72px' }}></span><span className="bone" style={{ width: '72px' }}></span><span className="bone" style={{ width: '72px' }}></span><span className="bone" style={{ width: '72px' }}></span></div></div></section>
    <section style={{ borderTop: '1px solid var(--color-line)', paddingTop: '32px' }}><h2>Empty</h2>
      <div className="state" style={{ padding: '32px 0 0' }}><h3>No Science scores yet</h3><p className="soft">Set what the quarter grade is made of, then type the marks.</p><Soon className="btn small">Set up Science</Soon></div></section>
    <section style={{ borderTop: '1px solid var(--color-line)', paddingTop: '32px' }}><h2>Error</h2>
      <div className="state" style={{ padding: '32px 0 0' }}><h3><span className="dot owed"></span>Scores not saved</h3><p className="soft">There is no internet. Your 12 scores are safe on this tablet. Try again when you are back online.</p><Soon className="btn small">Try again</Soon></div></section>
    </>
  )
}
