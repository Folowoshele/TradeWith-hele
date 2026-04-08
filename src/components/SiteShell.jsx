import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navLinks, ticker } from '../data/data'

const STORAGE_EMAIL_KEY = 'tradewithshele_user_email'
const STORAGE_PASSWORD_KEY = 'tradewithshele_user_password'

function SiteShell({ children }) {
  const location = useLocation()

  const [authMode, setAuthMode] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [authMessage, setAuthMessage] = useState('')
  const [authError, setAuthError] = useState('')

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  function resetAuthFields() {
    setEmail('')
    setPassword('')
    setAuthMessage('')
    setAuthError('')
  }

  function openAuth(mode) {
    setAuthMode(mode)
    resetAuthFields()
  }

  function closeAuth() {
    setAuthMode('')
    resetAuthFields()
  }

  function handleAuthSubmit(event) {
    event.preventDefault()
    setAuthMessage('')
    setAuthError('')

    const cleanEmail = email.trim().toLowerCase()
    const cleanPassword = password.trim()

    if (cleanEmail === '' || cleanPassword === '') {
      setAuthError('Please enter both email and password.')
      return
    }

    if (authMode === 'signup') {
      localStorage.setItem(STORAGE_EMAIL_KEY, cleanEmail)
      localStorage.setItem(STORAGE_PASSWORD_KEY, cleanPassword)
      setAuthMessage('Sign up successful. You can now login with this account.')
      return
    }

    const savedEmail = localStorage.getItem(STORAGE_EMAIL_KEY)
    const savedPassword = localStorage.getItem(STORAGE_PASSWORD_KEY)

    if (cleanEmail === savedEmail && cleanPassword === savedPassword) {
      setAuthMessage('Login successful. Welcome back.')
    } else {
      setAuthError('Wrong email or password. Try again or sign up first.')
    }
  }

  const isLogin = authMode === 'login'
  const modalTitle = isLogin ? 'Login' : 'Sign Up'
  const submitLabel = isLogin ? 'Login' : 'Create Account'

  return (
    <>
      <header className="site-header">
        <div className="ticker-strip">
          {ticker.map((item) => (
            <div key={item.symbol} className="ticker-item">
              <span>{item.symbol}</span>
              <strong>{item.price}</strong>
              <em className={item.move.startsWith('+') ? 'up' : 'down'}>{item.move}</em>
            </div>
          ))}
        </div>

        <div className="brand-row">
          <Link to="/" className="brand">
            <span className="brand-mark">TW</span>
            <div>
              <h1>TradeWith$hele</h1>
              <p>Live Market News, Signals and Trading Tools</p>
            </div>
          </Link>

          <div className="header-cta">
            <button className="ghost-btn" type="button" onClick={() => openAuth('login')}>Login</button>
            <button className="solid-btn" type="button" onClick={() => openAuth('signup')}>Sign Up</button>
          </div>
        </div>

        <nav className="main-nav">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </header>

      {authMode !== '' && (
        <div className="auth-modal-backdrop" onClick={closeAuth}>
          <div className="auth-modal" onClick={(event) => event.stopPropagation()}>
            <div className="auth-modal-head">
              <h3>{modalTitle}</h3>
              <button type="button" className="ghost-btn auth-close-btn" onClick={closeAuth}>Close</button>
            </div>

            <form className="auth-form" onSubmit={handleAuthSubmit}>
              <label htmlFor="auth-email">Email</label>
              <input
                id="auth-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter your email"
              />

              <label htmlFor="auth-password">Password</label>
              <input
                id="auth-password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
              />

              <button type="submit" className="solid-btn">
                {submitLabel}
              </button>

              {authMessage !== '' && <p className="auth-success">{authMessage}</p>}
              {authError !== '' && <p className="auth-error">{authError}</p>}
            </form>
          </div>
        </div>
      )}

      {children}

      <footer className="site-footer">
        <div>
          <h4>TradeWith$hele</h4>
          <p>Market insights, forex signals, and trading tools inspired by institutional workflows.</p>
        </div>

        <div className="footer-links">
          {navLinks.map((link) => (
            <Link key={link.to} to={link.to}>{link.label}</Link>
          ))}
        </div>

        <small>&copy; 2026 TradeWith$hele. All rights reserved.</small>
      </footer>
    </>
  )
}

export default SiteShell
