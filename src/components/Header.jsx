import { NavLink } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'

function Header({ cartCount }) {
  const { user, logout } = useAuth()

  return (
    <header className="header">
      <NavLink className="logo-link logo" to="/">CampusEats</NavLink>
      <nav className="nav">
        <NavLink className="link" to="/" end>Vendors</NavLink>
        <NavLink className="link" to="/orders">My Orders</NavLink>
        <NavLink className="link cart" to="/cart">
          Cart <span className="badge">{cartCount}</span>
        </NavLink>

        {user ? (
          <>
            <span className="user-name">{user.displayName || user.email}</span>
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