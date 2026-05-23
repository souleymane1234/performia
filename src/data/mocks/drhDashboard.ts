export type AlertSeverity = 'info' | 'warning' | 'urgent'

export type DrhKpi = {
  id: string
  label: string
  value: string
  detail?: string
  trend?: { direction: 'up' | 'down' | 'neutral'; label: string }
  tone: 'brand' | 'warning' | 'success' | 'danger' | 'neutral'
}

export type DrhAlert = {
  id: string
  collaborator: string
  service: string
  message: string
  severity: AlertSeverity
  daysOpen: number
}

export type EvolutionPoint = {
  period: string
  score: number
  sectorAvg: number
}

export type ServiceHeatmapRow = {
  id: string
  name: string
  headcount: number
  avgScore: number
  trend: number
  alerts: number
  inTraining: number
}

export const drhUser = {
  name: 'Aminata Koné',
  role: 'DRH',
  company: 'Orange Côte d\'Ivoire',
  sector: 'Télécom',
}

export const drhKpis: DrhKpi[] = [
  {
    id: 'avg-score',
    label: 'Score moyen entreprise',
    value: '7.4',
    detail: '/10',
    trend: { direction: 'up', label: '+0.8 pts vs T3' },
    tone: 'brand',
  },
  {
    id: 'active-alerts',
    label: 'Alertes actives',
    value: '12',
    trend: { direction: 'down', label: '-3 vs mois dernier' },
    tone: 'warning',
  },
  {
    id: 'in-training',
    label: 'Profils en formation',
    value: '8',
    detail: 'sur 142 collaborateurs',
    tone: 'brand',
  },
  {
    id: 'reassignments',
    label: 'Réaffectations suggérées',
    value: '3',
    trend: { direction: 'neutral', label: 'IA · score < 4' },
    tone: 'danger',
  },
  {
    id: 'avg-evolution',
    label: 'Évolution moyenne',
    value: '+0.8',
    detail: 'pts / cycle',
    trend: { direction: 'up', label: '+12% vs N-1' },
    tone: 'success',
  },
  {
    id: 'sector-rank',
    label: 'Rang sectoriel',
    value: '4e',
    detail: 'sur 47 entreprises',
    trend: { direction: 'up', label: 'Top 9% · Télécom' },
    tone: 'success',
  },
]

export const evolutionData: EvolutionPoint[] = [
  { period: 'T1 2024', score: 6.2, sectorAvg: 6.0 },
  { period: 'T2 2024', score: 6.5, sectorAvg: 6.1 },
  { period: 'T3 2024', score: 6.8, sectorAvg: 6.2 },
  { period: 'T4 2024', score: 7.1, sectorAvg: 6.3 },
  { period: 'T1 2025', score: 7.4, sectorAvg: 6.4 },
]

export const drhAlerts: DrhAlert[] = [
  {
    id: 'a1',
    collaborator: 'Diallo T.',
    service: 'Technique',
    message: 'Score 3.8 — réaffectation suggérée par l\'IA',
    severity: 'urgent',
    daysOpen: 5,
  },
  {
    id: 'a2',
    collaborator: 'Ouattara S.',
    service: 'Commercial',
    message: 'Formation non démarrée — 48h après date prévue',
    severity: 'urgent',
    daysOpen: 2,
  },
  {
    id: 'a3',
    collaborator: 'Bamba M.',
    service: 'Projets',
    message: 'Test de validation non passé (J+7)',
    severity: 'warning',
    daysOpen: 4,
  },
  {
    id: 'a4',
    collaborator: 'Traoré L.',
    service: 'Finance',
    message: 'Écart auto-éval / manager > 3 pts détecté',
    severity: 'warning',
    daysOpen: 6,
  },
  {
    id: 'a5',
    collaborator: 'Coulibaly R.',
    service: 'RH',
    message: 'Risque de départ prédit à 68% — 60 jours',
    severity: 'info',
    daysOpen: 1,
  },
]

export const serviceHeatmap: ServiceHeatmapRow[] = [
  { id: 's1', name: 'Commercial', headcount: 38, avgScore: 8.1, trend: 0.6, alerts: 1, inTraining: 2 },
  { id: 's2', name: 'Technique', headcount: 42, avgScore: 6.9, trend: 0.2, alerts: 4, inTraining: 3 },
  { id: 's3', name: 'Finance', headcount: 18, avgScore: 7.6, trend: 0.4, alerts: 2, inTraining: 1 },
  { id: 's4', name: 'Marketing', headcount: 14, avgScore: 7.2, trend: -0.1, alerts: 1, inTraining: 0 },
  { id: 's5', name: 'RH', headcount: 12, avgScore: 7.8, trend: 0.5, alerts: 2, inTraining: 1 },
  { id: 's6', name: 'Projets', headcount: 18, avgScore: 6.4, trend: -0.3, alerts: 2, inTraining: 1 },
]

export function scoreToHeatTone(score: number): 'high' | 'mid' | 'low' {
  if (score >= 7.5) return 'high'
  if (score >= 6) return 'mid'
  return 'low'
}
