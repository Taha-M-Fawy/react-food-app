import React, { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import './admin.css'

export default function AdminLogin() {
  const { signIn, isAuthenticated, isSupabaseConfigured } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const redirectTo = location.state?.from?.pathname || '/admin'

  if (isAuthenticated) {
    return <Navigate to={redirectTo} replace />
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!email.trim() || !password) {
      setError('Please enter both your admin email and password.')
      return
    }

    setError('')
    setSubmitting(true)
    try {
      await signIn(email, password)
      showToast('Signed in to FoodBaz Admin Dashboard.', 'success')
      navigate(redirectTo, { replace: true })
    } catch (authError) {
      const msg = authError?.message || 'Invalid credentials. Please try again.'
      setError(msg)
      showToast(msg, 'error')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="admin-auth-page">
      <div className="admin-auth-card">
        <p className="page-kicker">FoodBaz Staff Portal</p>
        <h1>Admin &amp; Kitchen Login</h1>
        <p className="admin-auth-subtitle">
          Sign in with your Supabase admin account to manage live orders and menu inventory.
        </p>

        {!isSupabaseConfigured && (
          <div className="admin-warning-banner" role="alert">
            <strong>Supabase key not set:</strong> Paste your <code>VITE_SUPABASE_ANON_KEY</code>{' '}
            in <code>.env</code> and restart the Vite dev server to enable authentication.
          </div>
        )}

        <form className="admin-auth-form" onSubmit={handleSubmit} noValidate>
          <label className="admin-field">
            <span>Admin Email</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="admin@foodbaz.eg"
              autoComplete="email"
              disabled={submitting}
              required
            />
          </label>

          <label className="admin-field">
            <span>Password</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
              disabled={submitting}
              required
            />
          </label>

          {error && (
            <p className="checkout-error" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="btn1 admin-submit-btn" disabled={submitting}>
            {submitting ? 'Signing In...' : 'Sign In to Dashboard'}
          </button>
        </form>

        <div className="admin-auth-footer">
          <Link to="/" className="back-link">
            &larr; Return to Storefront
          </Link>
        </div>
      </div>
    </main>
  )
}
