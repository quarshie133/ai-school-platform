import { NavLink, useLocation } from 'react-router-dom'

/** Fees pages are shared. Finance has them in its own menu, so it needs no tabs. */
export const useFees = () => {
  const finance = useLocation().pathname.startsWith('/finance')
  return finance
    ? { finance, record: '/finance/record', balances: '/finance/balances', me: 'Mr. Daniel Tetteh Quaye' }
    : { finance, record: '/admin/fees/record', balances: '/admin/fees/balances', me: 'Mr. Samuel Nii Laryea' }
}
export function FeeTabs() {
  if (useFees().finance) return null
  return (
    <nav className="seg" aria-label="Fees">
      <NavLink end to="/admin/fees">Fee structure</NavLink><NavLink to="/admin/fees/record">Take payment</NavLink><NavLink to="/admin/fees/balances">Balances</NavLink>
    </nav>
  )
}
