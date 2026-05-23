import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  GripVertical,
  Plus,
  Save,
  Trash2,
} from 'lucide-react'
import { useAuth } from '../auth/AuthContext'
import { AppHeader } from '../layout/AppHeader'
import {
  createCriterion,
  createSection,
  fieldTypeLabels,
  sectionTypeLabels,
  type EditorCriterion,
  type EditorSection,
  type FieldType,
  type SectionType,
} from '../../data/mocks/formEditor'
import {
  assignableDirections,
  createEmptyTenantForm,
  DEFAULT_TENANT_ID,
  getSectionsWeightTotal,
  getTenantForm,
  saveTenantForm,
  type TenantFormRecord,
} from '../../data/tenantForms'
import './ConfigurationPage.css'
import './FormEditorPage.css'

type DragKind = 'section' | 'criterion'

type DragState = {
  kind: DragKind
  sectionId: string
  id: string
} | null

function reorder<T>(items: T[], fromIndex: number, toIndex: number): T[] {
  const next = [...items]
  const [removed] = next.splice(fromIndex, 1)
  next.splice(toIndex, 0, removed)
  return next
}

export function FormEditorPage() {
  const { formId = 'nouveau' } = useParams<{ formId: string }>()
  const navigate = useNavigate()
  const { user } = useAuth()
  const tenantId = user?.tenantId ?? DEFAULT_TENANT_ID

  const initial = useMemo(() => {
    if (formId === 'nouveau') {
      return createEmptyTenantForm(tenantId, 'Direction Commerciale')
    }
    return getTenantForm(tenantId, formId) ?? createEmptyTenantForm(tenantId, 'Direction Commerciale')
  }, [formId, tenantId])

  const [form, setForm] = useState<TenantFormRecord>(initial)
  const [dragging, setDragging] = useState<DragState>(null)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    setForm(initial)
  }, [initial])

  const totalCriteria = form.sections.reduce((n, s) => n + s.criteria.length, 0)
  const weightTotal = getSectionsWeightTotal(form)
  const weightOk = weightTotal === 100

  const persist = (next: TenantFormRecord) => {
    saveTenantForm(tenantId, next)
    setForm(next)
  }

  const handleSave = () => {
    persist({ ...form, version: bumpPatchVersion(form.version) })
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const updateSection = (sectionId: string, patch: Partial<EditorSection>) => {
    setForm((prev) => ({
      ...prev,
      sections: prev.sections.map((s) =>
        s.id === sectionId ? { ...s, ...patch } : s,
      ),
    }))
  }

  const updateCriterion = (
    sectionId: string,
    criterionId: string,
    patch: Partial<EditorCriterion>,
  ) => {
    setForm((prev) => ({
      ...prev,
      sections: prev.sections.map((s) =>
        s.id === sectionId
          ? {
              ...s,
              criteria: s.criteria.map((c) =>
                c.id === criterionId ? { ...c, ...patch } : c,
              ),
            }
          : s,
      ),
    }))
  }

  const addCriterion = (sectionId: string) => {
    setForm((prev) => ({
      ...prev,
      sections: prev.sections.map((s) =>
        s.id === sectionId
          ? { ...s, criteria: [...s.criteria, createCriterion()] }
          : s,
      ),
    }))
  }

  const removeCriterion = (sectionId: string, criterionId: string) => {
    setForm((prev) => ({
      ...prev,
      sections: prev.sections.map((s) =>
        s.id === sectionId
          ? { ...s, criteria: s.criteria.filter((c) => c.id !== criterionId) }
          : s,
      ),
    }))
  }

  const addSection = () => {
    setForm((prev) => ({
      ...prev,
      sections: [...prev.sections, createSection(prev.sections.length + 1)],
    }))
  }

  const removeSection = (sectionId: string) => {
    setForm((prev) => {
      if (prev.sections.length <= 1) return prev
      return {
        ...prev,
        sections: prev.sections.filter((s) => s.id !== sectionId),
      }
    })
  }

  const dropSection = useCallback(
    (targetSectionId: string) => {
      if (!dragging || dragging.kind !== 'section') return
      if (dragging.id === targetSectionId) return

      setForm((prev) => {
        const from = prev.sections.findIndex((s) => s.id === dragging.id)
        const to = prev.sections.findIndex((s) => s.id === targetSectionId)
        if (from < 0 || to < 0) return prev
        return { ...prev, sections: reorder(prev.sections, from, to) }
      })
      setDragging(null)
    },
    [dragging],
  )

  const dropCriterion = useCallback(
    (sectionId: string, targetCriterionId: string) => {
      if (!dragging || dragging.kind !== 'criterion') return
      if (dragging.sectionId !== sectionId) return
      if (dragging.id === targetCriterionId) return

      setForm((prev) => ({
        ...prev,
        sections: prev.sections.map((s) => {
          if (s.id !== sectionId) return s
          const from = s.criteria.findIndex((c) => c.id === dragging.id)
          const to = s.criteria.findIndex((c) => c.id === targetCriterionId)
          if (from < 0 || to < 0) return s
          return { ...s, criteria: reorder(s.criteria, from, to) }
        }),
      }))
      setDragging(null)
    },
    [dragging],
  )

  return (
    <>
      <AppHeader
        title="Éditeur de formulaire"
        subtitle={`Formulaire propre à ${user?.company ?? 'votre entreprise'}`}
        toolbar={
          saved ? (
            <span className="form-editor__saved-badge">Enregistré</span>
          ) : null
        }
      />

      <div className="form-editor">
        <div className="form-editor__toolbar">
          <Link to="/app/configuration" className="form-editor__back">
            <ArrowLeft size={18} strokeWidth={2} aria-hidden="true" />
            Configuration
          </Link>
          <div className="form-editor__toolbar-actions">
            <span className="form-editor__meta">
              {form.sections.length} sections · {totalCriteria} critères · {form.assignedTo}
            </span>
            <button
              type="button"
              className="config-page__btn config-page__btn--primary"
              onClick={handleSave}
            >
              <Save size={16} strokeWidth={2} aria-hidden="true" />
              Enregistrer
            </button>
          </div>
        </div>

        <div className="form-editor__content">
          <div className="form-editor__tenant-banner">
            <strong>Grille d&apos;évaluation de votre entreprise</strong>
            <p>
              Ces critères sont uniques à {user?.company ?? 'votre organisation'}. Les autres
              entreprises PerformIA ont leurs propres formulaires, isolés du vôtre.
            </p>
          </div>

          <div className="form-editor__meta-card">
            <label className="form-editor__field">
              <span>Nom du formulaire</span>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              />
            </label>
            <label className="form-editor__field">
              <span>Direction / service</span>
              <select
                value={form.assignedTo}
                onChange={(e) => setForm((p) => ({ ...p, assignedTo: e.target.value }))}
              >
                {assignableDirections.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </label>
            <label className="form-editor__field">
              <span>Secteur (référence)</span>
              <input
                type="text"
                value={form.sector}
                onChange={(e) => setForm((p) => ({ ...p, sector: e.target.value }))}
              />
            </label>
            <label className="form-editor__toggle-active">
              <input
                type="checkbox"
                checked={form.isActive}
                onChange={(e) => setForm((p) => ({ ...p, isActive: e.target.checked }))}
              />
              <span>Formulaire actif pour cette direction</span>
            </label>
          </div>

          <div className="form-editor__blocks-bar">
            <p className="form-editor__hint">
              Ajoutez des blocs (objectifs, compétences, leadership…) et des critères. Glissez{' '}
              <GripVertical size={14} className="form-editor__hint-icon" aria-hidden="true" /> pour
              réordonner.
            </p>
            <div className="form-editor__blocks-actions">
              <span
                className={`form-editor__weight-total${weightOk ? ' form-editor__weight-total--ok' : ''}`}
              >
                Pondération totale : {weightTotal}%
                {!weightOk ? ' (recommandé : 100%)' : ''}
              </span>
              <button
                type="button"
                className="form-editor__add-section"
                onClick={addSection}
              >
                <Plus size={16} strokeWidth={2} aria-hidden="true" />
                Ajouter un bloc
              </button>
            </div>
          </div>

          {form.sections.map((section, index) => (
            <section
              key={section.id}
              className={`form-editor__section${dragging?.kind === 'section' && dragging.id === section.id ? ' form-editor__section--dragging' : ''}`}
              onDragOver={(e) => {
                e.preventDefault()
                e.dataTransfer.dropEffect = 'move'
              }}
              onDrop={() => dropSection(section.id)}
            >
              <header className="form-editor__section-head">
                <button
                  type="button"
                  className="form-editor__grip"
                  draggable
                  aria-label={`Déplacer la section ${section.name}`}
                  onDragStart={() =>
                    setDragging({ kind: 'section', sectionId: section.id, id: section.id })
                  }
                  onDragEnd={() => setDragging(null)}
                >
                  <GripVertical size={18} strokeWidth={2} />
                </button>
                <div className="form-editor__section-fields">
                  <span className="form-editor__section-index">Bloc {index + 1}</span>
                  <input
                    type="text"
                    className="form-editor__section-name"
                    value={section.name}
                    onChange={(e) =>
                      updateSection(section.id, { name: e.target.value })
                    }
                  />
                  <select
                    className="form-editor__section-type"
                    value={section.type}
                    onChange={(e) =>
                      updateSection(section.id, {
                        type: e.target.value as SectionType,
                      })
                    }
                    aria-label="Type de bloc"
                  >
                    {(Object.keys(sectionTypeLabels) as SectionType[]).map((t) => (
                      <option key={t} value={t}>
                        {sectionTypeLabels[t]}
                      </option>
                    ))}
                  </select>
                  <label className="form-editor__weight">
                    Pondération
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={section.weight}
                      onChange={(e) =>
                        updateSection(section.id, {
                          weight: Number(e.target.value),
                        })
                      }
                    />
                    <span>%</span>
                  </label>
                  {form.sections.length > 1 ? (
                    <button
                      type="button"
                      className="form-editor__delete-section"
                      onClick={() => removeSection(section.id)}
                      aria-label="Supprimer ce bloc"
                    >
                      <Trash2 size={16} strokeWidth={2} />
                    </button>
                  ) : null}
                </div>
              </header>

              <ul className="form-editor__criteria">
                {section.criteria.map((criterion) => (
                  <li
                    key={criterion.id}
                    className={`form-editor__criterion${dragging?.kind === 'criterion' && dragging.id === criterion.id ? ' form-editor__criterion--dragging' : ''}`}
                    onDragOver={(e) => {
                      e.preventDefault()
                      e.dataTransfer.dropEffect = 'move'
                    }}
                    onDrop={() => dropCriterion(section.id, criterion.id)}
                  >
                    <button
                      type="button"
                      className="form-editor__grip"
                      draggable
                      aria-label="Déplacer le critère"
                      onDragStart={(e) => {
                        e.stopPropagation()
                        setDragging({
                          kind: 'criterion',
                          sectionId: section.id,
                          id: criterion.id,
                        })
                      }}
                      onDragEnd={() => setDragging(null)}
                    >
                      <GripVertical size={16} strokeWidth={2} />
                    </button>
                    <input
                      type="text"
                      className="form-editor__criterion-label"
                      value={criterion.label}
                      onChange={(e) =>
                        updateCriterion(section.id, criterion.id, {
                          label: e.target.value,
                        })
                      }
                    />
                    <select
                      className="form-editor__criterion-type"
                      value={criterion.fieldType}
                      onChange={(e) =>
                        updateCriterion(section.id, criterion.id, {
                          fieldType: e.target.value as FieldType,
                        })
                      }
                    >
                      {(Object.keys(fieldTypeLabels) as FieldType[]).map((t) => (
                        <option key={t} value={t}>
                          {fieldTypeLabels[t]}
                        </option>
                      ))}
                    </select>
                    <label className="form-editor__criterion-weight">
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={criterion.weight}
                        onChange={(e) =>
                          updateCriterion(section.id, criterion.id, {
                            weight: Number(e.target.value),
                          })
                        }
                      />
                      <span>%</span>
                    </label>
                    <label className="form-editor__required">
                      <input
                        type="checkbox"
                        checked={criterion.isRequired}
                        onChange={(e) =>
                          updateCriterion(section.id, criterion.id, {
                            isRequired: e.target.checked,
                          })
                        }
                      />
                      Requis
                    </label>
                    <button
                      type="button"
                      className="form-editor__delete"
                      aria-label="Supprimer le critère"
                      onClick={() => removeCriterion(section.id, criterion.id)}
                    >
                      <Trash2 size={16} strokeWidth={2} />
                    </button>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className="form-editor__add-criterion"
                onClick={() => addCriterion(section.id)}
              >
                <Plus size={16} strokeWidth={2} aria-hidden="true" />
                Ajouter un critère
              </button>
            </section>
          ))}

          <div className="form-editor__footer">
            <button
              type="button"
              className="config-page__btn config-page__btn--ghost"
              onClick={() => navigate('/app/configuration')}
            >
              Annuler
            </button>
            <button
              type="button"
              className="config-page__btn config-page__btn--primary"
              onClick={() => {
                handleSave()
                navigate('/app/configuration')
              }}
            >
              <Save size={16} strokeWidth={2} aria-hidden="true" />
              Publier le formulaire
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

function bumpPatchVersion(version: string): string {
  const match = version.match(/v(\d+)\.(\d+)/)
  if (!match) return 'v1.1'
  return `v${match[1]}.${Number(match[2]) + 1}`
}
