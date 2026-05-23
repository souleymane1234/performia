import { useMemo } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { useAuth } from '../auth/AuthContext'
import {
  aiRecommendation,
  computeScores,
  getCriterionLabel,
  getEvaluationForm,
  nextSteps,
  storageKey,
  type ScoresMap,
} from '../../data/mocks/evaluationForm'
import { DEFAULT_TENANT_ID } from '../../data/tenantForms'
import { CriterionBar } from './components/CriterionBar'
import './eval-module.css'
import './EvaluationResultsPage.css'

export function EvaluationResultsPage() {
  const { evaluationId = '' } = useParams<{ evaluationId: string }>()
  const navigate = useNavigate()
  const { user } = useAuth()
  const tenantId = user?.tenantId ?? DEFAULT_TENANT_ID
  const form = useMemo(
    () => getEvaluationForm(evaluationId, tenantId),
    [evaluationId, tenantId],
  )

  const scores: ScoresMap = useMemo(() => {
    const stored = sessionStorage.getItem(storageKey(evaluationId))
    if (stored) {
      try {
        return JSON.parse(stored) as ScoresMap
      } catch {
        /* ignore */
      }
    }
    return Object.fromEntries(
      form.criteria.map((c) => [c.id, c.defaultScore]),
    ) as ScoresMap
  }, [evaluationId, form.criteria])

  const computed = useMemo(
    () =>
      computeScores(form.criteria, scores, {
        weightObjectives: form.weightObjectives,
        weightDaily: form.weightDaily,
      }),
    [form.criteria, form.weightObjectives, form.weightDaily, scores],
  )

  const objPercent = Math.round(form.weightObjectives * 100)
  const dailyPercent = Math.round(form.weightDaily * 100)

  const globalPercent = (computed.globalScore / 10) * 100

  return (
    <div className="eval-module">
      <div className="eval-form__topbar">
        <button
          type="button"
          className="eval-form__back"
          onClick={() => navigate(`/app/evaluations/${evaluationId}`)}
        >
          <ArrowLeft size={18} strokeWidth={2} aria-hidden="true" />
          Modifier l&apos;évaluation
        </button>
      </div>

      <div className="eval-module__content">
        <p className="eval-module__eyebrow">
          Analyse IA — Résultats &amp; recommandations
        </p>

        <section className="eval-results__summary eval-module__card">
          <div className="eval-results__summary-head">
            <div>
              <h2 className="eval-results__name">{form.profile.fullName}</h2>
              <p className="eval-results__meta">
                {form.profile.department} · {form.profile.experienceYears} ans
                d&apos;expérience
              </p>
            </div>
            <div className="eval-results__score-block">
              <span className="eval-results__score-value">
                {Math.round(computed.globalScore)}/10
              </span>
              <span
                className={`eval-results__mention eval-results__mention--${computed.mentionKey}`}
              >
                {computed.mention}
              </span>
            </div>
          </div>

          <div className="eval-results__global-bar">
            <div
              className="eval-results__global-fill"
              style={{ width: `${globalPercent}%` }}
            />
          </div>

          <div className="eval-results__breakdown">
            <span>
              Objectifs {objPercent}% : {computed.objectivesAvg}/10
            </span>
            <span>
              Quotidien {dailyPercent}% : {computed.dailyAvg}/10
            </span>
          </div>
          <p className="eval-results__form-ref">
            Calculé selon la grille : {form.formName}
          </p>
        </section>

        <section className="eval-module__card">
          <h2 className="eval-module__card-title">Détail par critère</h2>
          {form.criteria.map((c) => (
            <CriterionBar
              key={c.id}
              label={getCriterionLabel(c)}
              score={scores[c.id] ?? c.defaultScore}
            />
          ))}
        </section>

        <section className="eval-results__reco eval-module__card">
          <h2 className="eval-module__card-title">Recommandation IA</h2>
          <p className="eval-results__reco-title">{aiRecommendation.title}</p>
          <p className="eval-results__reco-body">{aiRecommendation.body}</p>
        </section>

        <section className="eval-module__card">
          <h2 className="eval-module__card-title">Prochaines étapes suggérées</h2>
          <p className="eval-results__steps-lead">Planification calendaire</p>
          <ul className="eval-results__steps">
            {nextSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
        </section>

        <div className="eval-module__actions">
          <button
            type="button"
            className="eval-module__btn eval-module__btn--ghost"
            onClick={() => navigate(`/app/evaluations/${evaluationId}`)}
          >
            Modifier l&apos;évaluation
          </button>
          <Link
            to="/app/evaluations"
            className="eval-module__btn eval-module__btn--primary"
          >
            Plan de formation IA
            <ArrowUpRight size={18} strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  )
}
