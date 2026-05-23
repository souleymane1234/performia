import { TrendingDown, TrendingUp, Minus } from 'lucide-react'
import type { DrhKpi } from '../../../data/mocks/drhDashboard'
import './KpiCard.css'

type KpiCardProps = {
  kpi: DrhKpi
}

export function KpiCard({ kpi }: KpiCardProps) {
  const TrendIcon =
    kpi.trend?.direction === 'up'
      ? TrendingUp
      : kpi.trend?.direction === 'down'
        ? TrendingDown
        : Minus

  return (
    <article className={`kpi-card kpi-card--${kpi.tone}`}>
      <p className="kpi-card__label">{kpi.label}</p>
      <div className="kpi-card__value-row">
        <span className="kpi-card__value">{kpi.value}</span>
        {kpi.detail ? <span className="kpi-card__detail">{kpi.detail}</span> : null}
      </div>
      {kpi.trend ? (
        <p className={`kpi-card__trend kpi-card__trend--${kpi.trend.direction}`}>
          <TrendIcon size={14} strokeWidth={2.5} aria-hidden="true" />
          {kpi.trend.label}
        </p>
      ) : null}
    </article>
  )
}
