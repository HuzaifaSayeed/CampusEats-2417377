import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import { getAuthErrorMessage } from '../authErrors.js'
import { useOnlineStatus } from '../hooks/useOnlineStatus.js'

function RegisterPage() {
  const online = useOnlineStatus()
  const { register, loginWithGoogle } = useAuth()
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    if (!online) return
    setError('')

    if (!name.trim()) {
      setError('Please enter your name.')
      return
    }

    setSubmitting(true)
    try {
      await register(name, email.trim(), password)
      navigate('/', { replace: true })
    } catch (err) {
      setError(getAuthErrorMessage(err))
    } finally {
      setSubmitting(false)
    }
  }

  async function handleGoogleSignUp() {
    if (!online) return
    setError('')
    setSubmitting(true)
    try {
      await loginWithGoogle()
      navigate('/', { replace: true })
    } catch (err) {
      setError(getAuthErrorMessage(err))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="container">
      <div className="card auth-page">
        <h2>Create an account</h2>
        <p className="muted">Register to place and track campus food orders.</p>

        {error && (
          <p className="field-error" role="alert">
            {error}
          </p>
        )}

        <form className="form" onSubmit={handleSubmit}>
          <label htmlFor="reg-name">Full name</label>
          <input
            id="reg-name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label htmlFor="reg-email">Email</label>
          <input
            id="reg-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label htmlFor="reg-password">Password (min 6 characters)</label>
          <input
            id="reg-password"
            type="password"
            autoComplete="new-password"
            minLength={6}
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {!online && (
            <p className="field-error">You need a connection to register.</p>
          )}

          <button
            type="submit"
            className="btn"
            disabled={submitting || !online}
          >
            {submitting ? 'Creating account…' : 'Register'}
          </button>
        </form>

        <button
          type="button"
          className="btn btn-outline"
          onClick={handleGoogleSignUp}
          disabled={submitting || !online}
        >
          Continue with Google
        </button>

        <p className="muted" style={{ marginTop: '1rem' }}>
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </div>
    </main>
  )
}

export default RegisterPage