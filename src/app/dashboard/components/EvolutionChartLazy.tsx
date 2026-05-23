import { lazy, Suspense } from 'react'
import type { EvolutionPoint } from '../../../data/mocks/drhDashboard'
import './EvolutionChartLazy.css'

const EvolutionChart = lazy(() =>
  import('./EvolutionChart').then((m) => ({ default: m.EvolutionChart })),
)

type EvolutionChartLazyProps = {
  data: EvolutionPoint[]
}

export function EvolutionChartLazy({ data }: EvolutionChartLazyProps) {
  return (
    <Suspense
      fallback={
        <div className="chart-skeleton" aria-busy="true" aria-label="Chargement du graphique">
          <div className="chart-skeleton__bars" />
        </div>
      }
    >
      <EvolutionChart data={data} />
    </Suspense>
  )
}
