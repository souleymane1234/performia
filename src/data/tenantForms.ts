import type { EditorForm, EditorSection } from './mocks/formEditor'
import { getLibraryForm } from './sectorLibrary'

export const DEFAULT_TENANT_ID = 'tenant-orange-ci'

export type TenantFormRecord = EditorForm & {
  tenantId: string
  version: string
  isActive: boolean
  /** Direction ou service concerné — chaque entreprise définit ses propres fiches */
  assignedTo: string
  source: 'tenant' | 'cloned_from_library'
  librarySourceId?: string
  createdAt: string
  updatedAt: string
}

export type TenantFormSummary = {
  id: string
  name: string
  sector: string
  version: string
  isActive: boolean
  assignedTo: string
  weightObjectives: number
  weightDaily: number
  criteriaCount: number
  lastUpdated: string
  source: TenantFormRecord['source']
}

function storageKey(tenantId: string) {
  return `performia_tenant_forms_${tenantId}`
}

function countCriteria(sections: EditorSection[]) {
  return sections.reduce((n, s) => n + s.criteria.length, 0)
}

function toSummary(form: TenantFormRecord): TenantFormSummary {
  const obj = form.sections.find((s) => s.type === 'objectives')
  const daily = form.sections.find((s) => s.type === 'daily')
  return {
    id: form.id,
    name: form.name,
    sector: form.sector,
    version: form.version,
    isActive: form.isActive,
    assignedTo: form.assignedTo,
    weightObjectives: obj?.weight ?? 80,
    weightDaily: daily?.weight ?? 20,
    criteriaCount: countCriteria(form.sections),
    lastUpdated: form.updatedAt,
    source: form.source,
  }
}

function defaultOrangeForms(): TenantFormRecord[] {
  const now = '22 mai 2026'
  return [
    {
      id: 'form-commercial-oci',
      tenantId: DEFAULT_TENANT_ID,
      name: 'Évaluation — Direction Commerciale',
      sector: 'Télécom',
      version: 'v1.2',
      isActive: true,
      assignedTo: 'Direction Commerciale',
      source: 'tenant',
      createdAt: '12 janv. 2025',
      updatedAt: now,
      sections: [
        {
          id: 'sec-obj',
          name: 'Objectifs commerciaux OCI',
          type: 'objectives',
          weight: 75,
          criteria: [
            { id: 'c1', label: 'CA mensuel zone Abidjan', fieldType: 'slider', weight: 30, isRequired: true },
            { id: 'c2', label: 'NPS clients entreprises', fieldType: 'slider', weight: 25, isRequired: true },
            { id: 'c3', label: 'Taux de rétention abonnements', fieldType: 'slider', weight: 25, isRequired: true },
            { id: 'c4', label: 'Cross-sell services data', fieldType: 'slider', weight: 20, isRequired: true },
          ],
        },
        {
          id: 'sec-daily',
          name: 'Comportements professionnels',
          type: 'daily',
          weight: 25,
          criteria: [
            { id: 'c5', label: 'Prospection & closing', fieldType: 'slider', weight: 40, isRequired: true },
            { id: 'c6', label: 'Reporting CRM Orange', fieldType: 'slider', weight: 30, isRequired: true },
            { id: 'c7', label: 'Collaboration agence / terrain', fieldType: 'slider', weight: 30, isRequired: true },
          ],
        },
      ],
    },
    {
      id: 'form-technique-oci',
      tenantId: DEFAULT_TENANT_ID,
      name: 'Évaluation — Direction Technique',
      sector: 'Télécom',
      version: 'v1.0',
      isActive: true,
      assignedTo: 'Technique',
      source: 'tenant',
      createdAt: '5 fév. 2025',
      updatedAt: now,
      sections: [
        {
          id: 'sec-obj',
          name: 'Objectifs réseau & infra',
          type: 'objectives',
          weight: 80,
          criteria: [
            { id: 't1', label: 'Disponibilité réseau (SLA)', fieldType: 'slider', weight: 35, isRequired: true },
            { id: 't2', label: 'Temps de résolution incidents P1', fieldType: 'slider', weight: 35, isRequired: true },
            { id: 't3', label: 'Déploiements dans les délais', fieldType: 'slider', weight: 30, isRequired: true },
          ],
        },
        {
          id: 'sec-daily',
          name: 'Performance quotidienne',
          type: 'daily',
          weight: 20,
          criteria: [
            { id: 't4', label: 'Documentation technique', fieldType: 'slider', weight: 50, isRequired: true },
            { id: 't5', label: 'Travail en équipe NOC', fieldType: 'slider', weight: 50, isRequired: true },
          ],
        },
      ],
    },
    {
      id: 'form-finance-oci',
      tenantId: DEFAULT_TENANT_ID,
      name: 'Évaluation — Direction Finance',
      sector: 'Télécom',
      version: 'v1.0',
      isActive: true,
      assignedTo: 'Finance',
      source: 'tenant',
      createdAt: '10 fév. 2025',
      updatedAt: now,
      sections: [
        {
          id: 'sec-obj',
          name: 'Objectifs finance',
          type: 'objectives',
          weight: 80,
          criteria: [
            { id: 'f1', label: 'Respect des délais de clôture', fieldType: 'slider', weight: 35, isRequired: true },
            { id: 'f2', label: 'Qualité du reporting', fieldType: 'slider', weight: 35, isRequired: true },
            { id: 'f3', label: 'Maîtrise des écarts budgétaires', fieldType: 'slider', weight: 30, isRequired: true },
          ],
        },
        {
          id: 'sec-daily',
          name: 'Performance quotidienne',
          type: 'daily',
          weight: 20,
          criteria: [
            { id: 'f4', label: 'Rigueur & conformité', fieldType: 'slider', weight: 50, isRequired: true },
            { id: 'f5', label: 'Collaboration transverse', fieldType: 'slider', weight: 50, isRequired: true },
          ],
        },
      ],
    },
    {
      id: 'form-rh-oci',
      tenantId: DEFAULT_TENANT_ID,
      name: 'Évaluation — Direction RH',
      sector: 'Télécom',
      version: 'v1.0',
      isActive: true,
      assignedTo: 'RH',
      source: 'tenant',
      createdAt: '1 mars 2025',
      updatedAt: now,
      sections: [
        {
          id: 'sec-obj',
          name: 'Objectifs RH',
          type: 'objectives',
          weight: 80,
          criteria: [
            { id: 'r1', label: 'Délai moyen de recrutement', fieldType: 'slider', weight: 50, isRequired: true },
            { id: 'r2', label: 'Taux de satisfaction onboarding', fieldType: 'slider', weight: 50, isRequired: true },
          ],
        },
        {
          id: 'sec-daily',
          name: 'Performance quotidienne',
          type: 'daily',
          weight: 20,
          criteria: [
            { id: 'r3', label: 'Conseil aux managers', fieldType: 'slider', weight: 100, isRequired: true },
          ],
        },
      ],
    },
  ]
}

export function loadTenantForms(tenantId: string): TenantFormRecord[] {
  const defaults = defaultOrangeForms()
  try {
    const raw = localStorage.getItem(storageKey(tenantId))
    if (raw) {
      const stored = JSON.parse(raw) as TenantFormRecord[]
      const missing = defaults.filter(
        (d) => !stored.some((s) => s.id === d.id),
      )
      if (missing.length > 0) {
        const merged = [...stored, ...missing]
        saveTenantForms(tenantId, merged)
        return merged
      }
      return stored
    }
  } catch {
    /* ignore */
  }
  saveTenantForms(tenantId, defaults)
  return defaults
}

export function saveTenantForms(tenantId: string, forms: TenantFormRecord[]) {
  localStorage.setItem(storageKey(tenantId), JSON.stringify(forms))
}

export function listTenantFormSummaries(tenantId: string): TenantFormSummary[] {
  return loadTenantForms(tenantId).map(toSummary)
}

export function getTenantForm(
  tenantId: string,
  formId: string,
): TenantFormRecord | null {
  return loadTenantForms(tenantId).find((f) => f.id === formId) ?? null
}

export function saveTenantForm(tenantId: string, form: TenantFormRecord) {
  const forms = loadTenantForms(tenantId)
  const idx = forms.findIndex((f) => f.id === form.id)
  const next = { ...form, tenantId, updatedAt: new Date().toLocaleDateString('fr-FR') }
  if (idx >= 0) forms[idx] = next
  else forms.push(next)
  saveTenantForms(tenantId, forms)
}

export function createEmptyTenantForm(
  tenantId: string,
  assignedTo: string,
): TenantFormRecord {
  const id = `form-${Date.now()}`
  return {
    id,
    tenantId,
    name: 'Nouveau formulaire d\'évaluation',
    sector: 'Télécom',
    version: 'v1.0',
    isActive: false,
    assignedTo,
    source: 'tenant',
    createdAt: new Date().toLocaleDateString('fr-FR'),
    updatedAt: new Date().toLocaleDateString('fr-FR'),
    sections: [
      {
        id: `sec-obj-${id}`,
        name: 'Section 1 — Objectifs',
        type: 'objectives',
        weight: 80,
        criteria: [],
      },
      {
        id: `sec-daily-${id}`,
        name: 'Section 2 — Performance quotidienne',
        type: 'daily',
        weight: 20,
        criteria: [],
      },
    ],
  }
}

export function cloneFromLibrary(
  tenantId: string,
  libraryId: string,
  assignedTo: string,
  customName?: string,
): TenantFormRecord | null {
  const lib = getLibraryForm(libraryId)
  if (!lib) return null
  const id = `form-${Date.now()}`
  const libItem = lib
  return {
    ...structuredClone(libItem),
    id,
    tenantId,
    name: customName ?? `Évaluation — ${assignedTo}`,
    version: 'v1.0',
    isActive: false,
    assignedTo,
    source: 'cloned_from_library',
    librarySourceId: libraryId,
    createdAt: new Date().toLocaleDateString('fr-FR'),
    updatedAt: new Date().toLocaleDateString('fr-FR'),
  }
}

const departmentAliases: Record<string, string[]> = {
  commercial: ['direction commerciale', 'commercial', 'ventes'],
  technique: ['technique', 'it', 'réseau', 'reseau'],
  finance: ['finance', 'comptabilité', 'comptabilite', 'contrôle de gestion'],
  rh: ['rh', 'ressources humaines', 'drh'],
  marketing: ['marketing', 'communication'],
  projets: ['projets', 'project', 'pmo'],
}

function departmentMatchesForm(department: string, assignedTo: string): boolean {
  const normalized = department.toLowerCase().trim()
  const assigned = assignedTo.toLowerCase().trim()
  if (assigned === normalized) return true
  if (normalized.includes(assigned) || assigned.includes(normalized)) return true
  for (const aliases of Object.values(departmentAliases)) {
    const deptHit = aliases.some((a) => normalized.includes(a) || a.includes(normalized))
    const formHit = aliases.some((a) => assigned.includes(a) || a.includes(assigned))
    if (deptHit && formHit) return true
  }
  return false
}

/** Formulaire actif pour une direction — critères propres à l'entreprise */
export function getActiveFormForDepartment(
  tenantId: string,
  department: string,
): TenantFormRecord | null {
  const forms = loadTenantForms(tenantId)
  const match = forms.find(
    (f) => f.isActive && departmentMatchesForm(department, f.assignedTo),
  )
  return match ?? forms.find((f) => f.isActive) ?? forms[0] ?? null
}

export function editorFormToEvaluationCriteria(form: TenantFormRecord) {
  return form.sections.flatMap((section) =>
    section.criteria.map((c) => ({
      id: c.id,
      label: c.label,
      section: section.type,
      sectionId: section.id,
      sectionName: section.name,
      sectionWeight: section.weight,
      defaultScore: 5,
      weight: c.weight,
    })),
  )
}

export function getSectionsWeightTotal(form: TenantFormRecord) {
  return form.sections.reduce((sum, s) => sum + s.weight, 0)
}

export function getFormWeights(form: TenantFormRecord) {
  const obj = form.sections.find((s) => s.type === 'objectives')
  const daily = form.sections.find((s) => s.type === 'daily')
  return {
    weightObjectives: (obj?.weight ?? 80) / 100,
    weightDaily: (daily?.weight ?? 20) / 100,
  }
}

export const assignableDirections = [
  'Toute l\'entreprise',
  'Direction Commerciale',
  'Commercial',
  'Technique',
  'RH',
  'Finance',
  'Marketing',
  'Projets',
]
