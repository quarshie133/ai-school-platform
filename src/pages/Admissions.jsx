import { Seg, Soon } from '../components/Ui.jsx'
import { classes } from '../data.js'

export default function Admissions() {
  return (
    <>
    <header className="head">
      <div><p className="soft">2 applications are waiting</p><h1>New student</h1></div></header>
    <div className="cols">
      <form className="grow stack g48">
        <section className="stack g24"><h2>The child</h2>
          <div className="form">
            <label className="field "><span className="label">First names</span><input type="text" defaultValue="Nana Akua" /></label>
            <label className="field "><span className="label">Surname</span><input type="text" defaultValue="Sarpong" /></label>
            <label className="field "><span className="label">Date of birth</span><input type="text" defaultValue="12 March 2022" /></label>
            <div className="field"><span className="label">Sex</span><Seg options="Girl|Boy" start="Girl"></Seg></div>
            <label className="field "><span className="label">Class</span><select defaultValue="Kindergarten">{classes.map((c) => <option key={c.name}>{c.name}</option>)}</select></label>
            <label className="field "><span className="label">Starts</span><select defaultValue="Next school year, 2027/2028"><option>Now, Semester 2</option><option>Next school year, 2027/2028</option></select></label></div></section>
        <section className="stack g24"><h2>Guardian</h2>
          <div className="form">
            <label className="field "><span className="label">Full name</span><input type="text" defaultValue="Mrs. Doris Sarpong" /></label>
            <label className="field "><span className="label">Relationship</span><select defaultValue="Mother"><option>Mother</option><option>Father</option><option>Guardian</option></select></label>
            <label className="field bad"><span className="label">Phone for SMS</span><input type="text" defaultValue="024 000 022" /><span className="why">This number is one digit short. Enter all 10 digits.</span></label>
            <label className="field "><span className="label">Second phone, if any</span><input type="text" defaultValue="" /></label>
            <label className="field wide"><span className="label">Home address</span><input type="text" defaultValue="Madina, Accra" /></label></div></section>
        <section className="stack g24"><h2>Health and previous school</h2>
          <div className="form">
            <label className="field "><span className="label">Allergies or conditions</span><input type="text" defaultValue="None" /></label>
            <label className="field "><span className="label">Previous school, if any</span><input type="text" defaultValue="" /></label></div></section>
        <div className="btns"><Soon className="btn">Admit student</Soon><Soon className="btn quiet">Save for later</Soon></div></form>
      <aside style={{ width: '320px' }} className="stack g48">
        <section><h2 style={{ marginBottom: '16px' }}>Waiting for a decision</h2>
          <ul className="rows">
            <li><span className="grow">Nana Akua Sarpong<small>Kindergarten, received 19 Feb 2027</small></span></li>
            <li><span className="grow">Fiifi Hayford<small>2nd Grade, received 17 Feb 2027</small></span></li></ul></section>
        <section><h2 style={{ marginBottom: '16px' }}>Papers to collect</h2>
          <ul className="rows">
            <li><span className="grow">Birth certificate</span><span><span className="dot"></span>Received</span></li>
            <li><span className="grow">Immunisation card</span><span><span className="dot"></span>Received</span></li>
            <li><span className="grow">Passport photo</span><span><span className="dot part"></span>Missing</span></li></ul></section><p className="soft">The admission number is given when you admit the student.</p></aside></div>
    </>
  )
}
