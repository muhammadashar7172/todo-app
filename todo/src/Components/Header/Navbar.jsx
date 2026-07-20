import { useState, useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { Link, useNavigate } from 'react-router-dom'

const Navbar = () => {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('todo_user')) } catch { return null }
  })
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const handleUserChange = () => {
      try { setUser(JSON.parse(localStorage.getItem('todo_user'))) } catch { setUser(null) }
    }
    window.addEventListener('userChange', handleUserChange)

    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('userChange', handleUserChange)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const handleLogout = useCallback(() => {
    localStorage.removeItem('todo_token')
    localStorage.removeItem('todo_user')
    window.dispatchEvent(new Event('userChange'))
    setMenuOpen(false)
    navigate('/')
  }, [navigate])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <nav className={`premium-navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="premium-nav-inner">
          <Link className="premium-brand" to="/" onClick={closeMenu}>
            <span className="brand-icon">✦</span>
            <span className="brand-text">Todos</span>
            {user && (
              <span className="brand-user">
                {user.name || user.email}
              </span>
            )}
          </Link>

          <div className="premium-desktop-menu">
            <div className="premium-nav-links">
              <Link className="premium-link" to="/" onClick={closeMenu}>Home</Link>
              {user && (
                <>
                  <Link className="premium-link" to="/add" onClick={closeMenu}>Add Todo</Link>
                  <Link className="premium-link" to="/todos" onClick={closeMenu}>All Todos</Link>
                </>
              )}
              <Link className="premium-link" to="/contact" onClick={closeMenu}>Contact</Link>
            </div>
            <div className="premium-nav-actions">
              {user ? (
                <>
                  <Link className="premium-btn premium-btn-dash" to="/dashboard" onClick={closeMenu}>Dashboard</Link>
                  <button className="premium-btn premium-btn-logout" onClick={handleLogout}>Logout</button>
                </>
              ) : (
                <>
                  <Link className="premium-btn premium-btn-login" to="/auth/login" onClick={closeMenu}>Login</Link>
                  <Link className="premium-btn premium-btn-register" to="/auth/register" onClick={closeMenu}>Register</Link>
                </>
              )}
            </div>
          </div>

          <button
            className={`premium-toggler ${menuOpen ? 'active' : ''}`}
            type="button"
            onClick={() => setMenuOpen(prev => !prev)}
            aria-label="Toggle menu"
          >
            <span className="toggler-bar" />
            <span className="toggler-bar" />
            <span className="toggler-bar" />
          </button>
        </div>
      </nav>

      {createPortal(
        <>
          <div className={`pm-overlay ${menuOpen ? 'show' : ''}`} onClick={closeMenu} />
          <div className={`pm-drawer ${menuOpen ? 'show' : ''}`}>
            <div className="pm-drawer-header">
              <div className="pm-drawer-top">
                <div className="pm-drawer-brand">
                  <span className="pm-drawer-icon">✦</span>
                  <span className="pm-drawer-title">Todos</span>
                </div>
                <button className="pm-drawer-close" onClick={closeMenu} aria-label="Close menu">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
              {user && (
                <div className="pm-drawer-user">
                  <div className="pm-drawer-avatar">
                    {(user.name || user.email || '?')[0].toUpperCase()}
                  </div>
                  <div className="pm-drawer-user-info">
                    <span className="pm-drawer-user-name">{user.name || 'User'}</span>
                    <span className="pm-drawer-user-email">{user.email}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="pm-drawer-divider" />

            <div className="pm-drawer-nav">
              <Link className="pm-link" to="/" onClick={closeMenu}>
                <span className="pm-link-icon">🏠</span>
                <span className="pm-link-text">Home</span>
                <span className="pm-link-arrow">›</span>
              </Link>
              {user && (
                <>
                  <Link className="pm-link" to="/add" onClick={closeMenu}>
                    <span className="pm-link-icon">+</span>
                    <span className="pm-link-text">Add Todo</span>
                    <span className="pm-link-arrow">›</span>
                  </Link>
                  <Link className="pm-link" to="/todos" onClick={closeMenu}>
                    <span className="pm-link-icon">📋</span>
                    <span className="pm-link-text">All Todos</span>
                    <span className="pm-link-arrow">›</span>
                  </Link>
                </>
              )}
              <Link className="pm-link" to="/contact" onClick={closeMenu}>
                <span className="pm-link-icon">✉️</span>
                <span className="pm-link-text">Contact</span>
                <span className="pm-link-arrow">›</span>
              </Link>
            </div>

            <div className="pm-drawer-divider" />

            <div className="pm-drawer-actions">
              {user ? (
                <>
                  <Link className="pm-action-btn pm-action-dash" to="/dashboard" onClick={closeMenu}>
                    <span className="pm-action-icon">👤</span>
                    <span>Dashboard</span>
                  </Link>
                  <button className="pm-action-btn pm-action-logout" onClick={handleLogout}>
                    <span className="pm-action-icon">🚪</span>
                    <span>Logout</span>
                  </button>
                </>
              ) : (
                <>
                  <Link className="pm-action-btn pm-action-login" to="/auth/login" onClick={closeMenu}>
                    Login
                  </Link>
                  <Link className="pm-action-btn pm-action-register" to="/auth/register" onClick={closeMenu}>
                    Create Account
                  </Link>
                </>
              )}
            </div>
          </div>
        </>,
        document.body
      )}
    </>
  )
}

export default Navbar
