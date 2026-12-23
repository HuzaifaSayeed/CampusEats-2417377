import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import { getAuthErrorMessage } from '../authErrors.js'
import { useOnlineStatus } from '../hooks/useOnlineStatus.js'

function LoginPage() {
  const online = useOnlineStatus()
  const { login, loginWithGoogle } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    if (!online) return
    setError('')
    setSubmitting(true)
    try {
      await login(email.trim(), password)
      navigate(from, { replace: true })
    } catch (err) {
      setError(getAuthErrorMessage(err))
    } finally {
      setSubmitting(false)
    }
  }

  async function handleGoogleLogin() {
    if (!online) return
    setError('')
    setSubmitting(true)
    try {
      await loginWithGoogle()
      navigate(from, { replace: true })
    } catch (err) {
      setError(getAuthErrorMessage(err))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="container">
      <div className="card auth-page">
        <h2>Log in</h2>
        <p className="muted">Sign in to order food from CampusEats.</p>

        {error && (
          <p className="field-error" role="alert">
            {error}
          </p>
        )}

        <form className="form" onSubmit={handleSubmit}>
          <label htmlFor="login-email">Email</label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {!online && (
            <p className="field-error">You need a connection to log in.</p>
          )}

          <button
            type="submit"
            className="btn"
            disabled={submitting || !online}
          >
            {submitting ? 'Signing in…' : 'Log in'}
          </button>
        </form>

        <button
          type="button"
          className="btn btn-outline"
          onClick={handleGoogleLogin}
          disabled={submitting || !online}
        >
          Continue with Google
        </button>

        <p className="muted" style={{ marginTop: '1rem' }}>
          New to CampusEats? <Link to="/register">Create an account</Link>
        </p>
      </div>
    </main>
  )
}

export default LoginPage