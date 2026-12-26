import { NavLink } from 'react-router-dom'

export const FeeTabs = () => (
  <nav className="seg" aria-label="Fees">
    <NavLink end to="/admin/fees">Fee structure</NavLink><NavLink to="/admin/fees/record">Take payment</NavLink><NavLink to="/admin/fees/balances">Balances</NavLink>
  </nav>
)
