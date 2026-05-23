import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useAuth } from '../auth/AuthContext'
import {
  getEvaluationForm,
  storageKey,
  type EvaluationFormData,
  type ScoresMap,
} from '../../data/mocks/evaluationForm'
import {
  employeeToProfile,
  loadTenantEmployees,
  type CollaboratorDisplayProfile,
  type TenantEmployee,
} from '../../data/tenantEmployees'
import { DEFAULT_TENANT_ID } from '../../data/tenantForms'
import { ScoreSlider } from './components/ScoreSlider'
import './eval-module.css'
import './EvaluationFormPage.css'

const emptyProfile: CollaboratorDisplayProfile = {
  fullName: '',
  matricule: '',
  department: '',
  jobTitle: '',
  experienceYears: 0,
  category: '',
  manager: '',
  email: '',
}

function resolveEmployeeId(
  routeId: string,
  isNew: boolean,
  employees: TenantEmployee[],
): string {
  if (employees.length === 0) return ''
  if (isNew) return employees[0].id
  if (employees.some((e) => e.id === routeId)) return routeId
  return employees[0].id
}

export function EvaluationFormPage() {
  const { evaluationId: routeId = '' } = useParams<{ evaluationId: string }>()
  const isNew = routeId === 'nouvelle'
  const navigate = useNavigate()
  const { user } = useAuth()
  const tenantId = user?.tenantId ?? DEFAULT_TENANT_ID

  const employees = useMemo(
    () =>
      [...loadTenantEmployees(tenantId)].sort((a, b) =>
        a.fullName.localeCompare(b.fullName, 'fr'),
      ),
    [tenantId],
  )

  const [selectedEmployeeId, setSelectedEmployeeId] = useState('')

  useEffect(() => {
    setSelectedEmployeeId((prev) => {
      if (prev && employees.some((e) => e.id === prev)) return prev
      return resolveEmployeeId(routeId, isNew, employees)
    })
  }, [routeId, isNew, employees])

  const { form, formLoadError } = useMemo(() => {
    if (!selectedEmployeeId) {
      return { form: null, formLoadError: null as string | null }
    }
    try {
      return {
        form: getEvaluationForm(selectedEmployeeId, tenantId),
        formLoadError: null as string | null,
      }
    } catch (e) {
      return {
        form: null,
        formLoadError: e instanceof Error ? e.message : 'Erreur inconnue',
      }
    }
  }, [selectedEmployeeId, tenantId])

  const handleEmployeeChange = (employeeId: string) => {
    setSelectedEmployeeId(employeeId)
    if (!isNew && employeeId) {
      navigate(`/app/evaluations/${employeeId}`, { replace: true })
    }
  }

  if (employees.length === 0) {
    return (
      <EvaluationFormShell>
        <p className="eval-form__error">
          Aucun collaborateur enregistré. Ajoutez des employés dans Configuration →
          Collaborateurs.
        </p>
        <Link to="/app/configuration" className="eval-form__error-link">
          Gérer les collaborateurs
        </Link>
      </EvaluationFormShell>
    )
  }

  return (
    <EvaluationFormContent
      form={form}
      formLoadError={formLoadError}
      employees={employees}
      selectedEmployeeId={selectedEmployeeId}
      onEmployeeChange={handleEmployeeChange}
      isNew={isNew}
    />
  )
}

function EvaluationFormShell({ children }: { children: ReactNode }) {
  return (
    <div className="eval-module">
      <div className="eval-form__topbar">
        <Link to="/app/evaluations" className="eval-form__back">
          <ArrowLeft size={18} strokeWidth={2} aria-hidden="true" />
          Retour aux évaluations
        </Link>
      </div>
      <div className="eval-module__content">{children}</div>
    </div>
  )
}

function EvaluationFormContent({
  form,
  formLoadError,
  employees,
  selectedEmployeeId,
  onEmployeeChange,
  isNew,
}: {
  form: EvaluationFormData | null
  formLoadError: string | null
  employees: TenantEmployee[]
  selectedEmployeeId: string
  onEmployeeChange: (id: string) => void
  isNew: boolean
}) {
  const navigate = useNavigate()

  const selectedEmployee = useMemo(
    () => employees.find((e) => e.id === selectedEmployeeId) ?? null,
    [employees, selectedEmployeeId],
  )

  const profile = selectedEmployee
    ? employeeToProfile(selectedEmployee)
    : emptyProfile

  const [scores, setScores] = useState<ScoresMap>({})
  const [savedAt, setSavedAt] = useState<string | null>(null)

  useEffect(() => {
    if (!form || !selectedEmployeeId) {
      setScores({})
      return
    }
    const stored = sessionStorage.getItem(storageKey(selectedEmployeeId))
    if (stored) {
      try {
        setScores(JSON.parse(stored) as ScoresMap)
        return
      } catch {
        /* ignore */
      }
    }
    setScores(
      Object.fromEntries(
        form.criteria.map((c) => [c.id, c.defaultScore]),
      ) as ScoresMap,
    )
  }, [selectedEmployeeId, form])

  const persistScores = useCallback(() => {
    if (!selectedEmployeeId || !form) return
    sessionStorage.setItem(storageKey(selectedEmployeeId), JSON.stringify(scores))
    const now = new Date()
    setSavedAt(
      now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
    )
  }, [selectedEmployeeId, scores, form])

  useEffect(() => {
    if (!form) return
    const timer = setInterval(persistScores, 30000)
    return () => clearInterval(timer)
  }, [persistScores, form])

  const updateScore = (id: string, value: number) => {
    if (!selectedEmployeeId) return
    setScores((prev) => {
      const next = { ...prev, [id]: value }
      sessionStorage.setItem(storageKey(selectedEmployeeId), JSON.stringify(next))
      return next
    })
    const now = new Date()
    setSavedAt(
      now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
    )
  }

  const handleAnalyze = () => {
    if (!selectedEmployeeId || !form) return
    persistScores()
    navigate(`/app/evaluations/${selectedEmployeeId}/resultats`)
  }

  const canAnalyze =
    Boolean(selectedEmployeeId) &&
    form !== null &&
    form.criteria.length > 0 &&
    !formLoadError

  return (
    <div className="eval-module">
      <div className="eval-form__topbar">
        <Link to="/app/evaluations" className="eval-form__back">
          <ArrowLeft size={18} strokeWidth={2} aria-hidden="true" />
          Retour aux évaluations
        </Link>
        {savedAt ? (
          <span className="eval-form__autosave">Sauvegardé à {savedAt}</span>
        ) : null}
      </div>

      <div className="eval-module__content">
        <p className="eval-module__eyebrow">Fiche d&apos;évaluation collaborateur</p>
        {form ? (
          <p className="eval-form__form-source">
            Grille entreprise : <strong>{form.formName}</strong>
            {selectedEmployee ? (
              <>
                {' '}
                · {selectedEmployee.department}
              </>
            ) : null}
          </p>
        ) : (
          <p className="eval-form__form-source eval-form__form-source--muted">
            {selectedEmployeeId
              ? 'Chargement de la grille d\u2019évaluation…'
              : 'Choisissez un collaborateur pour afficher la grille.'}
          </p>
        )}

        {formLoadError ? (
          <p className="eval-form__error eval-form__error--inline">{formLoadError}</p>
        ) : null}

        <section className="eval-module__card">
          <h2 className="eval-module__card-title">Informations du collaborateur</h2>
          <div className="eval-form__grid">
            <label className="eval-form__field eval-form__field--select">
              <span className="eval-form__field-label">Nom & Prénoms</span>
              <select
                className="eval-form__field-select"
                value={selectedEmployeeId}
                onChange={(e) => onEmployeeChange(e.target.value)}
              >
                {isNew ? (
                  <option value="">— Choisir un collaborateur —</option>
                ) : null}
                {employees.map((emp) => (
                  <option key={emp.id} value={emp.id}>
                    {emp.fullName}
                  </option>
                ))}
              </select>
            </label>
            <Field label="Matricule" value={profile.matricule || '—'} />
            <Field label="Direction / Service" value={profile.department || '—'} />
            <Field label="Fonction actuelle" value={profile.jobTitle || '—'} />
            <Field label="Manager (N+1)" value={profile.manager || '—'} />
            <Field label="Email professionnel" value={profile.email || '—'} />
            <Field
              label="Années d'expérience"
              value={profile.experienceYears ? String(profile.experienceYears) : '—'}
            />
            <Field label="Catégorie professionnelle" value={profile.category || '—'} />
          </div>
        </section>

        {form?.sections.map((section) => {
          const sectionCriteria = form.criteria.filter((c) => c.sectionId === section.id)
          if (sectionCriteria.length === 0) return null
          return (
            <section key={section.id} className="eval-module__card">
              <h2 className="eval-module__card-title">
                {section.name} ({section.weight}%)
              </h2>
              {sectionCriteria.map((c) => (
                <ScoreSlider
                  key={c.id}
                  id={c.id}
                  label={c.label}
                  value={scores[c.id] ?? c.defaultScore}
                  onChange={(v) => updateScore(c.id, v)}
                />
              ))}
            </section>
          )
        })}

        <div className="eval-module__actions">
          <Link
            to="/app/evaluations"
            className="eval-module__btn eval-module__btn--ghost"
          >
            Annuler
          </Link>
          <button
            type="button"
            className="eval-module__btn eval-module__btn--primary"
            disabled={!canAnalyze}
            onClick={handleAnalyze}
          >
            Lancer l&apos;analyse IA
            <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  )
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <label className="eval-form__field">
      <span className="eval-form__field-label">{label}</span>
      <input type="text" className="eval-form__field-input" value={value} readOnly />
    </label>
  )
}
