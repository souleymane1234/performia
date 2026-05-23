import type { ReactNode } from 'react'
import { Bell, Download, Search } from 'lucide-react'
import { useAuth } from '../auth/AuthContext'
import { drhAlerts } from '../../data/mocks/drhDashboard'
import './AppHeader.css'

type AppHeaderProps = {
  title: string
  subtitle?: string
  toolbar?: ReactNode
}

export function AppHeader({ title, subtitle, toolbar }: AppHeaderProps) {
  const { user } = useAuth()
  const initials = user?.name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase() ?? '—'
  const urgentCount = drhAlerts.filter((a) => a.severity === 'urgent').length

  return (
    <header className="app-header">
      <div className="app-header__titles">
        <h1 className="app-header__title">{title}</h1>
        {subtitle ? <p className="app-header__subtitle">{subtitle}</p> : null}
      </div>

      <div className="app-header__actions">
        {toolbar ? <div className="app-header__toolbar">{toolbar}</div> : null}

        <label className="app-header__search">
          <Search size={18} strokeWidth={2} aria-hidden="true" />
          <input
            type="search"
            placeholder="Rechercher un collaborateur, un service…"
            aria-label="Recherche"
          />
        </label>

        <button type="button" className="app-header__btn app-header__btn--ghost">
          <Download size={18} strokeWidth={2} aria-hidden="true" />
          <span>Exporter</span>
        </button>

        <button
          type="button"
          className="app-header__btn app-header__btn--notify"
          aria-label={`${urgentCount} alertes urgentes`}
        >
          <Bell size={18} strokeWidth={2} aria-hidden="true" />
          {urgentCount > 0 ? (
            <span className="app-header__notify-badge">{urgentCount}</span>
          ) : null}
        </button>

        <div className="app-header__user">
          <span className="app-header__avatar" aria-hidden="true">
            {initials}
          </span>
          <div className="app-header__user-info">
            <span className="app-header__user-name">{user?.name ?? '—'}</span>
            <span className="app-header__user-role">{user?.role ?? ''}</span>
          </div>
        </div>
      </div>
    </header>
  )
}
