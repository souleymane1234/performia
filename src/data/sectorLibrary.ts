import type { EditorForm } from './mocks/formEditor'

/** Modèles sectoriels PerformIA — point de départ, non utilisés tels quels par l'entreprise */
export type SectorLibraryItem = {
  id: string
  name: string
  sector: string
  description: string
  criteriaCount: number
}

export const sectorLibraryCatalog: SectorLibraryItem[] = [
  {
    id: 'lib-telecom',
    name: 'Télécom',
    sector: 'Télécom',
    description: 'CA, NPS, fidélisation, reportings, compétences terrain',
    criteriaCount: 10,
  },
  {
    id: 'lib-banque',
    name: 'Banque & Finance',
    sector: 'Banque & Finance',
    description: 'Conformité, gestion des risques, relation clientèle',
    criteriaCount: 12,
  },
  {
    id: 'lib-industrie',
    name: 'Industrie',
    sector: 'Industrie',
    description: 'Sécurité, productivité, qualité production',
    criteriaCount: 11,
  },
  {
    id: 'lib-services',
    name: 'Services',
    sector: 'Services',
    description: 'Satisfaction client, délais de prestation',
    criteriaCount: 9,
  },
]

const libraryForms: Record<string, EditorForm> = {
  'lib-telecom': {
    id: 'lib-telecom',
    name: 'Modèle Télécom',
    sector: 'Télécom',
    sections: [
      {
        id: 'sec-obj',
        name: 'Section 1 — Objectifs',
        type: 'objectives',
        weight: 80,
        criteria: [
          { id: 'c1', label: 'Atteinte du chiffre d\'affaires mensuel', fieldType: 'slider', weight: 25, isRequired: true },
          { id: 'c2', label: 'Satisfaction client (NPS interne)', fieldType: 'slider', weight: 20, isRequired: true },
          { id: 'c3', label: 'Taux de fidélisation portefeuille', fieldType: 'slider', weight: 20, isRequired: true },
          { id: 'c4', label: 'Nouveaux contrats signés', fieldType: 'slider', weight: 20, isRequired: true },
          { id: 'c5', label: 'Respect des délais et reportings', fieldType: 'slider', weight: 15, isRequired: true },
        ],
      },
      {
        id: 'sec-daily',
        name: 'Section 2 — Performance quotidienne',
        type: 'daily',
        weight: 20,
        criteria: [
          { id: 'c6', label: 'Volume de travail', fieldType: 'slider', weight: 20, isRequired: true },
          { id: 'c7', label: 'Qualité du travail', fieldType: 'slider', weight: 20, isRequired: true },
          { id: 'c8', label: 'Travail d\'équipe', fieldType: 'slider', weight: 20, isRequired: true },
          { id: 'c9', label: 'Assiduité & ponctualité', fieldType: 'slider', weight: 20, isRequired: true },
          { id: 'c10', label: 'Initiative & créativité', fieldType: 'slider', weight: 20, isRequired: true },
        ],
      },
    ],
  },
  'lib-banque': {
    id: 'lib-banque',
    name: 'Modèle Banque & Finance',
    sector: 'Banque & Finance',
    sections: [
      {
        id: 'sec-obj',
        name: 'Section 1 — Objectifs',
        type: 'objectives',
        weight: 80,
        criteria: [
          { id: 'c1', label: 'Atteinte des objectifs commerciaux', fieldType: 'slider', weight: 30, isRequired: true },
          { id: 'c2', label: 'Conformité réglementaire', fieldType: 'slider', weight: 30, isRequired: true },
          { id: 'c3', label: 'Gestion des risques opérationnels', fieldType: 'slider', weight: 20, isRequired: true },
        ],
      },
      {
        id: 'sec-daily',
        name: 'Section 2 — Performance quotidienne',
        type: 'daily',
        weight: 20,
        criteria: [
          { id: 'c4', label: 'Rigueur et précision', fieldType: 'slider', weight: 50, isRequired: true },
          { id: 'c5', label: 'Relation client', fieldType: 'slider', weight: 50, isRequired: true },
        ],
      },
    ],
  },
  'lib-industrie': {
    id: 'lib-industrie',
    name: 'Modèle Industrie',
    sector: 'Industrie',
    sections: [
      {
        id: 'sec-obj',
        name: 'Section 1 — Objectifs',
        type: 'objectives',
        weight: 80,
        criteria: [
          { id: 'c1', label: 'Productivité / rendement', fieldType: 'slider', weight: 35, isRequired: true },
          { id: 'c2', label: 'Qualité production', fieldType: 'slider', weight: 35, isRequired: true },
          { id: 'c3', label: 'Respect des normes sécurité', fieldType: 'slider', weight: 30, isRequired: true },
        ],
      },
      {
        id: 'sec-daily',
        name: 'Section 2 — Performance quotidienne',
        type: 'daily',
        weight: 20,
        criteria: [
          { id: 'c4', label: 'Discipline & ponctualité', fieldType: 'slider', weight: 50, isRequired: true },
          { id: 'c5', label: 'Esprit d\'équipe', fieldType: 'slider', weight: 50, isRequired: true },
        ],
      },
    ],
  },
  'lib-services': {
    id: 'lib-services',
    name: 'Modèle Services',
    sector: 'Services',
    sections: [
      {
        id: 'sec-obj',
        name: 'Section 1 — Objectifs',
        type: 'objectives',
        weight: 80,
        criteria: [
          { id: 'c1', label: 'Satisfaction client', fieldType: 'slider', weight: 40, isRequired: true },
          { id: 'c2', label: 'Respect des délais de prestation', fieldType: 'slider', weight: 40, isRequired: true },
        ],
      },
      {
        id: 'sec-daily',
        name: 'Section 2 — Performance quotidienne',
        type: 'daily',
        weight: 20,
        criteria: [
          { id: 'c3', label: 'Qualité de service', fieldType: 'slider', weight: 50, isRequired: true },
          { id: 'c4', label: 'Communication interne', fieldType: 'slider', weight: 50, isRequired: true },
        ],
      },
    ],
  },
}

export function getLibraryForm(libraryId: string): EditorForm | null {
  const form = libraryForms[libraryId]
  return form ? structuredClone(form) : null
}
