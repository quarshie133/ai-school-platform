import { useSearchParams } from 'react-router-dom'
import { LayoutGrid, Printer, Rows4, ScrollText } from 'lucide-react'
import { ChildPick } from '../components/ChildPick.jsx'
import { LAYOUTS, ReportSheet, useLayout } from '../components/ReportSheet.jsx'
import { Seg } from '../components/Ui.jsx'
import { CHILDREN } from '../children.js'

export default function ReportCard() {
  const [params, setParams] = useSearchParams()
  const child = params.get('child') in CHILDREN ? params.get('child') : 'Ama'
  const [layout, setLayout] = useLayout()
  return (
    <>
      <header className="head"><div><p className="soft">Semester 1 results, {CHILDREN[child].cls}</p><h1>Report card</h1></div><button type="button" className="btn" onClick={() => print()}><Printer size={24} aria-hidden />Print</button></header>
      <div className="head noprint" style={{ alignItems: 'center' }}><ChildPick child={child} setChild={(c) => setParams({ child: c }, { replace: true })} /><div className="field" data-tour="layout"><Seg options={LAYOUTS} icons={{ Classic: ScrollText, Modern: LayoutGrid, Compact: Rows4 }} value={layout} onChange={setLayout} label="Layout" /></div></div>
      <section className="desk printme paperdesk"><ReportSheet child={child} layout={layout} /></section>
      <p className="soft noprint">Parents and students print the layout you choose here.</p>
    </>
  )
}
