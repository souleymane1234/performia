import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Send } from 'lucide-react'
import { useAuth } from '../auth/AuthContext'
import { AppHeader } from '../layout/AppHeader'
import {
  getActiveCampaign,
  getEvaluationStats,
  getEvaluationsList,
  statusLabels,
  type EvaluationStatus,
} from '../../data/mocks/evaluations'
import { DEFAULT_TENANT_ID } from '../../data/tenantForms'
import './EvaluationsPage.css'

const filterOptions: { value: EvaluationStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'Tous' },
  { value: 'in_progress', label: 'En cours' },
  { value: 'submitted', label: 'Soumis' },
  { value: 'validated', label: 'Validé' },
  { value: 'draft', label: 'Brouillon' },
]

export function EvaluationsPage() {
  const { user } = useAuth()
  const tenantId = user?.tenantId ?? DEFAULT_TENANT_ID
  const [statusFilter, setStatusFilter] = useState<EvaluationStatus | 'all'>('all')

  const activeCampaign = useMemo(() => getActiveCampaign(tenantId), [tenantId])
  const evaluationStats = useMemo(() => getEvaluationStats(tenantId), [tenantId])
  const evaluationsList = useMemo(() => getEvaluationsList(tenantId), [tenantId])

  const filtered = useMemo(() => {
    if (statusFilter === 'all') return evaluationsList
    return evaluationsList.filter((e) => e.status === statusFilter)
  }, [statusFilter, evaluationsList])

  return (
    <>
      <AppHeader
        title="Évaluations"
        subtitle="Campagnes, fiches et suivi de complétion"
      />

      <div className="evaluations-page">
        <section className="evaluations-page__campaign">
          <div className="evaluations-page__campaign-main">
            <span className="evaluations-page__campaign-badge">Campagne active</span>
            <h2 className="evaluations-page__campaign-title">{activeCampaign.name}</h2>
            <p className="evaluations-page__campaign-meta">
              {activeCampaign.period} · {activeCampaign.scope}
            </p>
            <p className="evaluations-page__campaign-deadline">
              Date butoir : <strong>{activeCampaign.deadline}</strong>
            </p>
          </div>
          <div className="evaluations-page__campaign-actions">
            <button type="button" className="evaluations-page__btn evaluations-page__btn--ghost">
              <Send size={16} strokeWidth={2} aria-hidden="true" />
              Rappel J-7
            </button>
            <Link
              to="/app/evaluations/nouvelle"
              className="evaluations-page__btn evaluations-page__btn--primary"
            >
              <Plus size={16} strokeWidth={2} aria-hidden="true" />
              Nouvelle évaluation
            </Link>
          </div>
        </section>

        <section className="evaluations-page__stats" aria-label="Statistiques campagne">
          <StatCard label="Total" value={evaluationStats.total} />
          <StatCard label="En cours" value={evaluationStats.inProgress} tone="brand" />
          <StatCard label="Soumis" value={evaluationStats.submitted} tone="warning" />
          <StatCard label="Validés" value={evaluationStats.validated} tone="success" />
          <StatCard label="Brouillons" value={evaluationStats.draft} tone="neutral" />
        </section>

        <section className="evaluations-page__table-section">
          <div className="evaluations-page__toolbar">
            <div className="evaluations-page__filters" role="tablist" aria-label="Filtrer par statut">
              {filterOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  role="tab"
                  aria-selected={statusFilter === opt.value}
                  className={`evaluations-page__filter${statusFilter === opt.value ? ' evaluations-page__filter--active' : ''}`}
                  onClick={() => setStatusFilter(opt.value)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <span className="evaluations-page__count">
              {filtered.length} fiche{filtered.length > 1 ? 's' : ''}
            </span>
          </div>

          <div className="evaluations-page__table-wrap">
            <table className="evaluations-page__table">
              <thead>
                <tr>
                  <th>Collaborateur</th>
                  <th>Service</th>
                  <th>Évaluateur</th>
                  <th>Statut</th>
                  <th>Progression</th>
                  <th>Auto-éval.</th>
                  <th>N+1</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {filtered.map((row) => (
                  <tr key={row.id}>
                    <td>
                      <span className="evaluations-page__name">{row.collaborator}</span>
                      <span className="evaluations-page__role">{row.role}</span>
                    </td>
                    <td>{row.service}</td>
                    <td>{row.evaluator}</td>
                    <td>
                      <span className={`evaluations-page__status evaluations-page__status--${row.status}`}>
                        {statusLabels[row.status]}
                      </span>
                    </td>
                    <td>
                      <div className="evaluations-page__progress">
                        <div
                          className="evaluations-page__progress-bar"
                          style={{ width: `${row.progress}%` }}
                        />
                        <span>{row.progress}%</span>
                      </div>
                    </td>
                    <td>
                      <BoolBadge done={row.autoEvalDone} />
                    </td>
                    <td>
                      <BoolBadge done={row.managerEvalDone} />
                    </td>
                    <td>
                      <Link
                        to={`/app/evaluations/${row.id}`}
                        className="evaluations-page__row-action"
                      >
                        Ouvrir
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </>
  )
}

function StatCard({
  label,
  value,
  tone = 'neutral',
}: {
  label: string
  value: number
  tone?: 'brand' | 'success' | 'warning' | 'neutral'
}) {
  return (
    <article className={`evaluations-page__stat evaluations-page__stat--${tone}`}>
      <span className="evaluations-page__stat-value">{value}</span>
      <span className="evaluations-page__stat-label">{label}</span>
    </article>
  )
}

function BoolBadge({ done }: { done: boolean }) {
  return (
    <span className={`evaluations-page__bool${done ? ' evaluations-page__bool--yes' : ''}`}>
      {done ? 'Oui' : '—'}
    </span>
  )
}
