import { NavLink } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'

function Header({ cartCount }) {
  const { user, role, logout } = useAuth()

  return (
    <header className="header">
      <NavLink className="logo-link logo" to="/">CampusEats</NavLink>
      <nav className="nav">
        <NavLink className="link" to="/" end>Vendors</NavLink>
        {role === 'vendor' && <NavLink className="link" to="/dashboard">Dashboard</NavLink>}
        {role === 'admin' && <NavLink className="link" to="/admin">Admin</NavLink>}
        {role === 'student' && <NavLink className="link" to="/become-vendor">Sell food</NavLink>}
        <NavLink className="link" to="/orders">My Orders</NavLink>
        <NavLink className="link cart" to="/cart">
          Cart <span className="badge">{cartCount}</span>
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