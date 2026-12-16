import { useContext } from 'react'
import { NavLink } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import { CartContext } from '../context/cart-context.js'
import { useInstallPrompt } from '../hooks/useInstallPrompt.js'

function Header() {
  const { user, role, logout } = useAuth()
  const cart = useContext(CartContext)
  const count = cart?.count ?? 0
  const { canInstall, install } = useInstallPrompt()

  return (
    <header className="header">
      <NavLink className="logo-link logo" to="/">CampusEats</NavLink>
      <nav className="nav">
        {canInstall && (
          <button type="button" className="link install-btn" onClick={install}>
            Install app
          </button>
        )}
        <NavLink className="link" to="/" end>Vendors</NavLink>
        {role === 'vendor' && <NavLink className="link" to="/dashboard">Dashboard</NavLink>}
        {role === 'admin' && <NavLink className="link" to="/admin">Admin</NavLink>}
        {role === 'student' && <NavLink className="link" to="/become-vendor">Sell food</NavLink>}
        <NavLink className="link" to="/orders">My Orders</NavLink>
        <NavLink className="link cart" to="/cart">
          Cart {count > 0 && <span className="badge">{count}</span>}
        </NavLink>

        {user ? (
          <>
            <span className="user-name">
              {user.displayName || user.email} {role ? `(${role})` : ''}
            </span>
            <button type="button" className="link" onClick={logout}>
              Log out
            </button>
          </>
        ) : (
          <>
            <NavLink className="link" to="/login">Log in</NavLink>
            <NavLink className="link" to="/register">Register</NavLink>
          </>
        )}
      </nav>
    </header>
  )
}

export default Header