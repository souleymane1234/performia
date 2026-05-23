import { useState } from 'react'
import { AppHeader } from '../layout/AppHeader'
import {
  drhAlerts,
  drhKpis,
  evolutionData,
  serviceHeatmap,
} from '../../data/mocks/drhDashboard'
import { KpiCard } from './components/KpiCard'
import { EvolutionChartLazy } from './components/EvolutionChartLazy'
import { AlertsPanel } from './components/AlertsPanel'
import { ServiceHeatmap } from './components/ServiceHeatmap'
import { DashboardViewToggle, type DashboardViewMode } from './DashboardViewToggle'
import './DrhDashboard.css'

export function DrhDashboard() {
  const [viewMode, setViewMode] = useState<DashboardViewMode>('extended')
  const isExtended = viewMode === 'extended'

  return (
    <>
      <AppHeader
        title="Tableau de bord DRH"
        subtitle="Cycle T1 2025 · Vue consolidée entreprise"
        toolbar={<DashboardViewToggle mode={viewMode} onChange={setViewMode} />}
      />

      <div className={`drh-dashboard${isExtended ? '' : ' drh-dashboard--compact'}`}>
        <section className="drh-dashboard__kpis" aria-label="Indicateurs clés">
          {drhKpis.map((kpi) => (
            <KpiCard key={kpi.id} kpi={kpi} />
          ))}
        </section>

        {isExtended ? (
          <>
            <div className="drh-dashboard__middle">
              <section className="drh-dashboard__panel drh-dashboard__panel--chart">
                <header className="drh-dashboard__panel-head">
                  <div>
                    <h2 className="drh-dashboard__panel-title">Évolution du score moyen</h2>
                    <p className="drh-dashboard__panel-desc">
                      Comparaison trimestrielle vs moyenne secteur Télécom
                    </p>
                  </div>
                  <span className="drh-dashboard__chip">5 trimestres</span>
                </header>
                <EvolutionChartLazy data={evolutionData} />
              </section>

              <section className="drh-dashboard__panel drh-dashboard__panel--alerts">
                <header className="drh-dashboard__panel-head">
                  <div>
                    <h2 className="drh-dashboard__panel-title">Alertes actives</h2>
                    <p className="drh-dashboard__panel-desc">
                      {drhAlerts.length} situations nécessitant une action
                    </p>
                  </div>
                  <button type="button" className="drh-dashboard__link-btn">
                    Tout acquitter
                  </button>
                </header>
                <AlertsPanel alerts={drhAlerts} />
              </section>
            </div>

            <section className="drh-dashboard__panel drh-dashboard__panel--heatmap">
              <header className="drh-dashboard__panel-head">
                <div>
                  <h2 className="drh-dashboard__panel-title">Heat map par service</h2>
                  <p className="drh-dashboard__panel-desc">
                    Performance consolidée par direction
                  </p>
                </div>
              </header>
              <ServiceHeatmap services={serviceHeatmap} />
            </section>
          </>
        ) : (
          <p className="drh-dashboard__compact-hint">
            Mode compact — activez le mode étendu pour afficher graphiques, alertes et heat map.
          </p>
        )}
      </div>
    </>
  )
}
