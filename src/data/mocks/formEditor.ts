export type FieldType = 'slider' | 'radio' | 'text' | 'checkbox'

export type EditorCriterion = {
  id: string
  label: string
  fieldType: FieldType
  weight: number
  isRequired: boolean
}

export type SectionType = 'objectives' | 'daily' | 'skills' | 'leadership' | 'custom'

export type EditorSection = {
  id: string
  name: string
  type: SectionType
  weight: number
  criteria: EditorCriterion[]
}

export const sectionTypeLabels: Record<SectionType, string> = {
  objectives: 'Objectifs',
  daily: 'Performance quotidienne',
  skills: 'Compétences clés',
  leadership: 'Leadership / encadrement',
  custom: 'Bloc personnalisé',
}

export type EditorForm = {
  id: string
  name: string
  sector: string
  sections: EditorSection[]
}

const fieldTypeLabels: Record<FieldType, string> = {
  slider: 'Curseur 1–10',
  radio: 'Boutons radio',
  text: 'Texte libre',
  checkbox: 'Cases à cocher',
}

export { fieldTypeLabels }

export function getEditorForm(formId: string): EditorForm {
  const forms: Record<string, EditorForm> = {
    'form-tel': defaultTelecomForm,
    'form-custom': defaultCustomForm,
    nouveau: emptyForm,
  }
  return structuredClone(forms[formId] ?? defaultTelecomForm)
}

const defaultTelecomForm: EditorForm = {
  id: 'form-tel',
  name: 'Fiche standard — Télécom',
  sector: 'Télécom',
  sections: [
    {
      id: 'sec-obj',
      name: 'Section 1 — Objectifs',
      type: 'objectives',
      weight: 80,
      criteria: [
        {
          id: 'c1',
          label: 'Atteinte du chiffre d\'affaires mensuel',
          fieldType: 'slider',
          weight: 25,
          isRequired: true,
        },
        {
          id: 'c2',
          label: 'Satisfaction client (NPS interne)',
          fieldType: 'slider',
          weight: 20,
          isRequired: true,
        },
        {
          id: 'c3',
          label: 'Taux de fidélisation portefeuille',
          fieldType: 'slider',
          weight: 20,
          isRequired: true,
        },
        {
          id: 'c4',
          label: 'Nouveaux contrats signés',
          fieldType: 'slider',
          weight: 20,
          isRequired: true,
        },
        {
          id: 'c5',
          label: 'Respect des délais et reportings',
          fieldType: 'slider',
          weight: 15,
          isRequired: true,
        },
      ],
    },
    {
      id: 'sec-daily',
      name: 'Section 2 — Performance quotidienne',
      type: 'daily',
      weight: 20,
      criteria: [
        {
          id: 'c6',
          label: 'Volume de travail',
          fieldType: 'slider',
          weight: 20,
          isRequired: true,
        },
        {
          id: 'c7',
          label: 'Qualité du travail',
          fieldType: 'slider',
          weight: 20,
          isRequired: true,
        },
        {
          id: 'c8',
          label: 'Travail d\'équipe',
          fieldType: 'slider',
          weight: 20,
          isRequired: true,
        },
        {
          id: 'c9',
          label: 'Assiduité & ponctualité',
          fieldType: 'slider',
          weight: 20,
          isRequired: true,
        },
        {
          id: 'c10',
          label: 'Initiative & créativité',
          fieldType: 'slider',
          weight: 20,
          isRequired: true,
        },
      ],
    },
  ],
}

const defaultCustomForm: EditorForm = {
  ...defaultTelecomForm,
  id: 'form-custom',
  name: 'Fiche sur mesure — Commercial OCI',
  sections: defaultTelecomForm.sections.map((s) =>
    s.type === 'objectives' ? { ...s, weight: 75 } : { ...s, weight: 25 },
  ),
}

const emptyForm: EditorForm = {
  id: 'nouveau',
  name: 'Nouveau formulaire',
  sector: 'Télécom',
  sections: [
    {
      id: 'sec-obj-new',
      name: 'Section 1 — Objectifs',
      type: 'objectives',
      weight: 80,
      criteria: [],
    },
    {
      id: 'sec-daily-new',
      name: 'Section 2 — Performance quotidienne',
      type: 'daily',
      weight: 20,
      criteria: [],
    },
  ],
}

export function createCriterion(): EditorCriterion {
  return {
    id: `c-${Date.now()}`,
    label: 'Nouveau critère',
    fieldType: 'slider',
    weight: 10,
    isRequired: false,
  }
}

export function createSection(orderIndex: number): EditorSection {
  const id = `sec-${Date.now()}`
  return {
    id,
    name: `Bloc ${orderIndex} — Nouvelle section`,
    type: 'custom',
    weight: 0,
    criteria: [],
  }
}
