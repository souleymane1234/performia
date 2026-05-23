import {
  employeeToProfile,
  getTenantEmployee,
} from '../tenantEmployees'
import {
  DEFAULT_TENANT_ID,
  editorFormToEvaluationCriteria,
  getActiveFormForDepartment,
  getFormWeights,
} from '../tenantForms'

import type { SectionType } from './formEditor'
import type { EditorSection } from './formEditor'

export type Criterion = {
  id: string
  label: string
  section: SectionType
  sectionId: string
  sectionName: string
  sectionWeight: number
  defaultScore: number
  weight?: number
}

export type EvaluationSection = Pick<
  EditorSection,
  'id' | 'name' | 'type' | 'weight'
>

export type CollaboratorProfile = {
  fullName: string
  matricule: string
  department: string
  jobTitle: string
  experienceYears: number
  category: string
  manager: string
  email: string
}

export type EvaluationFormData = {
  id: string
  formId: string
  formName: string
  tenantId: string
  profile: CollaboratorProfile
  sections: EvaluationSection[]
  criteria: Criterion[]
  weightObjectives: number
  weightDaily: number
}

export function getEvaluationForm(
  employeeId: string,
  tenantId: string = DEFAULT_TENANT_ID,
): EvaluationFormData {
  const employee = getTenantEmployee(tenantId, employeeId)
  if (!employee) {
    throw new Error('Collaborateur introuvable. Enregistrez-le dans Configuration → Collaborateurs.')
  }

  const profile = employeeToProfile(employee)
  const tenantForm = getActiveFormForDepartment(tenantId, profile.department)

  if (!tenantForm) {
    throw new Error(
      `Aucun formulaire actif pour le service « ${profile.department} ». Créez-en un dans Configuration → Formulaires.`,
    )
  }

  const weights = getFormWeights(tenantForm)

  return {
    id: employeeId,
    formId: tenantForm.id,
    formName: tenantForm.name,
    tenantId,
    profile,
    sections: tenantForm.sections.map((s) => ({
      id: s.id,
      name: s.name,
      type: s.type,
      weight: s.weight,
    })),
    criteria: editorFormToEvaluationCriteria(tenantForm),
    weightObjectives: weights.weightObjectives,
    weightDaily: weights.weightDaily,
  }
}

export type ScoresMap = Record<string, number>

export type ComputedScores = {
  objectivesAvg: number
  dailyAvg: number
  globalScore: number
  mention: string
  mentionKey: 'excellent' | 'tres_bon' | 'bon' | 'passable' | 'insuffisant'
}

function weightedCriteriaAvg(items: Criterion[], scores: ScoresMap) {
  if (items.length === 0) return 0
  const totalWeight = items.reduce((acc, c) => acc + (c.weight ?? 1), 0)
  const sum = items.reduce(
    (acc, c) => acc + (scores[c.id] ?? c.defaultScore) * (c.weight ?? 1),
    0,
  )
  return sum / totalWeight
}

export function computeScores(
  criteria: Criterion[],
  scores: ScoresMap,
  weights?: { weightObjectives: number; weightDaily: number },
): ComputedScores {
  const sectionIds = [...new Set(criteria.map((c) => c.sectionId))]

  let globalScore = 0
  if (sectionIds.length > 0 && criteria.some((c) => c.sectionWeight > 0)) {
    const totalSectionWeight = sectionIds.reduce((sum, sid) => {
      const w = criteria.find((c) => c.sectionId === sid)?.sectionWeight ?? 0
      return sum + w
    }, 0)
    const divisor = totalSectionWeight > 0 ? totalSectionWeight : 100

    globalScore = sectionIds.reduce((acc, sid) => {
      const sectionCriteria = criteria.filter((c) => c.sectionId === sid)
      const sectionWeight = sectionCriteria[0]?.sectionWeight ?? 0
      const avg = weightedCriteriaAvg(sectionCriteria, scores)
      return acc + avg * (sectionWeight / divisor)
    }, 0)
  } else {
    const wObj = weights?.weightObjectives ?? 0.8
    const wDaily = weights?.weightDaily ?? 0.2
    const objectives = criteria.filter(
      (c) => c.section === 'objectives' || c.section === 'skills' || c.section === 'leadership' || c.section === 'custom',
    )
    const daily = criteria.filter((c) => c.section === 'daily')
    globalScore =
      weightedCriteriaAvg(objectives, scores) * wObj +
      weightedCriteriaAvg(daily, scores) * wDaily
  }

  const objectivesBucket = criteria.filter(
    (c) => c.section !== 'daily',
  )
  const dailyBucket = criteria.filter((c) => c.section === 'daily')

  const rounded = Math.round(globalScore * 10) / 10
  const mentionData = getMention(rounded)

  return {
    objectivesAvg: Math.round(weightedCriteriaAvg(objectivesBucket, scores) * 10) / 10,
    dailyAvg: Math.round(weightedCriteriaAvg(dailyBucket, scores) * 10) / 10,
    globalScore: rounded,
    mention: mentionData.label,
    mentionKey: mentionData.key,
  }
}

export function getMention(score: number): {
  label: string
  key: ComputedScores['mentionKey']
} {
  if (score >= 9) return { label: 'Excellent', key: 'excellent' }
  if (score >= 8) return { label: 'Très bon', key: 'tres_bon' }
  if (score >= 7) return { label: 'Bon', key: 'bon' }
  if (score >= 6) return { label: 'Passable', key: 'passable' }
  return { label: 'Insuffisant', key: 'insuffisant' }
}

export function getBarTone(score: number): 'high' | 'mid' | 'low' {
  if (score >= 8) return 'high'
  if (score >= 6) return 'mid'
  return 'low'
}

export function getCriterionLabel(criterion: Criterion): string {
  return criterion.label.replace(/^Objectif \d+ : /, '').replace(/^/, '')
}

export const aiRecommendation = {
  title: 'Profil stable — Formation de perfectionnement suggérée',
  body: "L'IA identifie un potentiel d'amélioration sur les axes les plus faibles de votre grille personnalisée. Une formation interne ciblée est recommandée sous 60 jours.",
}

export const nextSteps = [
  'Entretien de reconnaissance : dans les 30 jours',
  'Revue intermédiaire : dans 6 mois',
  "Prochain cycle d'évaluation : Exercice 2026",
]

export function storageKey(evalId: string) {
  return `performia_eval_scores_${evalId}`
}
