import { LayoutGrid, Maximize2 } from 'lucide-react'
import './DashboardViewToggle.css'

export type DashboardViewMode = 'compact' | 'extended'

type DashboardViewToggleProps = {
  mode: DashboardViewMode
  onChange: (mode: DashboardViewMode) => void
}

export function DashboardViewToggle({ mode, onChange }: DashboardViewToggleProps) {
  return (
    <div
      className="view-toggle"
      role="group"
      aria-label="Mode d'affichage du tableau de bord"
    >
      <button
        type="button"
        className={`view-toggle__btn${mode === 'compact' ? ' view-toggle__btn--active' : ''}`}
        onClick={() => onChange('compact')}
        aria-pressed={mode === 'compact'}
      >
        <LayoutGrid size={16} strokeWidth={2} aria-hidden="true" />
        Compact
      </button>
      <button
        type="button"
        className={`view-toggle__btn${mode === 'extended' ? ' view-toggle__btn--active' : ''}`}
        onClick={() => onChange('extended')}
        aria-pressed={mode === 'extended'}
      >
        <Maximize2 size={16} strokeWidth={2} aria-hidden="true" />
        Étendu
      </button>
    </div>
  )
}
