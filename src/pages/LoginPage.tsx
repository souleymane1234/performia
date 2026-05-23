import { useState, type FormEvent } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { demoCredentials, useAuth } from '../app/auth/AuthContext'
import './LoginPage.css'

export function LoginPage() {
  const { isAuthenticated, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as { from?: string } | null)?.from ?? '/app'

  const [email, setEmail] = useState(demoCredentials.email)
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  if (isAuthenticated) {
    return <Navigate to={from} replace />
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    const result = login(email, password)
    setLoading(false)

    if (!result.ok) {
      setError(result.error)
      return
    }

    navigate(from, { replace: true })
  }

  return (
    <div className="login-page">
      <div className="login-page__panel">
        <Link to="/" className="login-page__brand">
          <span className="login-page__brand-dot" aria-hidden="true" />
          <span>PerformIA</span>
        </Link>

        <h1 className="login-page__title">Connexion</h1>
        <p className="login-page__subtitle">
          Pilotez la performance interne de votre entreprise.
        </p>

        <form className="login-page__form" onSubmit={handleSubmit}>
          <label className="login-page__field">
            <span>Email professionnel</span>
            <input
              type="email"
              name="email"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>

          <label className="login-page__field">
            <span>Mot de passe</span>
            <input
              type="password"
              name="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              required
            />
          </label>

          {error ? (
            <p className="login-page__error" role="alert">
              {error}
            </p>
          ) : null}

          <button type="submit" className="login-page__submit" disabled={loading}>
            {loading ? 'Connexion…' : 'Se connecter'}
          </button>
        </form>

        <p className="login-page__demo">
          <strong>Démo :</strong> {demoCredentials.email} / {demoCredentials.password}
        </p>

        <Link to="/" className="login-page__back">
          ← Retour au site
        </Link>
      </div>
    </div>
  )
}
