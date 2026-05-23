import type { DrhAlert } from '../../../data/mocks/drhDashboard'
import './AlertsPanel.css'

type AlertsPanelProps = {
  alerts: DrhAlert[]
}

const severityLabels: Record<DrhAlert['severity'], string> = {
  urgent: 'Urgent',
  warning: 'Attention',
  info: 'Info',
}

export function AlertsPanel({ alerts }: AlertsPanelProps) {
  return (
    <ul className="alerts-panel">
      {alerts.map((alert) => (
        <li key={alert.id} className={`alerts-panel__item alerts-panel__item--${alert.severity}`}>
          <div className="alerts-panel__head">
            <span className={`alerts-panel__badge alerts-panel__badge--${alert.severity}`}>
              {severityLabels[alert.severity]}
            </span>
            <span className="alerts-panel__days">J+{alert.daysOpen}</span>
          </div>
          <p className="alerts-panel__name">
            {alert.collaborator}
            <span className="alerts-panel__service"> · {alert.service}</span>
          </p>
          <p className="alerts-panel__message">{alert.message}</p>
          <button type="button" className="alerts-panel__action">
            Voir le profil
          </button>
        </li>
      ))}
    </ul>
  )
}
