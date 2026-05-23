import { NavLink, useNavigate } from 'react-router-dom'
import { ArrowLeft, LogOut } from 'lucide-react'
import { useAuth } from '../auth/AuthContext'
import { appNavFooter, appNavItems } from '../config/navigation'
import './Sidebar.css'

export function Sidebar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <aside className="sidebar" aria-label="Navigation application">
      <div className="sidebar__brand">
        <NavLink to="/app" className="sidebar__logo">
          <span className="sidebar__logo-dot" aria-hidden="true" />
          <span className="sidebar__logo-text">PerformIA</span>
        </NavLink>
        <span className="sidebar__badge">{user?.role ?? 'App'}</span>
      </div>

      <div className="sidebar__tenant">
        <p className="sidebar__tenant-name">{user?.company ?? '—'}</p>
        <p className="sidebar__tenant-meta">{user?.email ?? ''}</p>
      </div>

      <nav className="sidebar__nav">
        <ul className="sidebar__list">
          {appNavItems.map((item) => {
            const Icon = item.icon
            return (
              <li key={item.id}>
                {item.disabled ? (
                  <span className="sidebar__link sidebar__link--disabled" aria-disabled="true">
                    <Icon className="sidebar__icon" size={18} strokeWidth={2} aria-hidden="true" />
                    <span>{item.label}</span>
                    <span className="sidebar__soon">Bientôt</span>
                  </span>
                ) : (
                  <NavLink
                    to={item.path}
                    end={item.path === '/app'}
                    className={({ isActive }) =>
                      `sidebar__link${isActive ? ' sidebar__link--active' : ''}`
                    }
                  >
                    <Icon className="sidebar__icon" size={18} strokeWidth={2} aria-hidden="true" />
                    <span>{item.label}</span>
                  </NavLink>
                )}
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="sidebar__footer">
        <ul className="sidebar__list">
          {appNavFooter.map((item) => {
            const Icon = item.icon
            return (
              <li key={item.id}>
                <span className="sidebar__link sidebar__link--disabled" aria-disabled="true">
                  <Icon className="sidebar__icon" size={18} strokeWidth={2} aria-hidden="true" />
                  <span>{item.label}</span>
                </span>
              </li>
            )
          })}
        </ul>
        <button type="button" className="sidebar__logout" onClick={handleLogout}>
          <LogOut size={16} strokeWidth={2} aria-hidden="true" />
          <span>Déconnexion</span>
        </button>
        <NavLink to="/" className="sidebar__back">
          <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
          <span>Retour au site</span>
        </NavLink>
      </div>
    </aside>
  )
}
