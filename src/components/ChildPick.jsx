import { Avatar } from './Ui.jsx'
import { CHILDREN } from '../children.js'

export const ChildPick = ({ child, setChild }) => (
  <div className="kids" role="group" aria-label="Child" data-tour="child">{Object.keys(CHILDREN).map((n) => <button key={n} type="button" aria-pressed={child === n} onClick={() => setChild(n)}><Avatar name={n + ' Frimpong'} size={48} />{n}</button>)}</div>
)
