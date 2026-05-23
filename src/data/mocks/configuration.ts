export type ConfigTab =
  | 'entreprise'
  | 'collaborateurs'
  | 'organisation'
  | 'formulaires'
  | 'utilisateurs'

export type TenantConfig = {
  name: string
  sector: string
  size: string
  plan: string
  country: string
  benchmarkOptIn: boolean
  evaluationPeriod: string
  weightObjectives: number
  weightDaily: number
}

export type OrgNode = {
  id: string
  name: string
  type: 'direction' | 'service' | 'equipe'
  headcount: number
  manager?: string
  children?: OrgNode[]
}

export type FormTemplate = {
  id: string
  name: string
  sector: string
  version: string
  isActive: boolean
  isCustom: boolean
  weightObjectives: number
  weightDaily: number
  criteriaCount: number
  lastUpdated: string
}

export type UserRole = 'admin' | 'manager' | 'collaborateur' | 'viewer'

export type TenantUser = {
  id: string
  name: string
  email: string
  role: UserRole
  department: string
  jobTitle: string
  isActive: boolean
  lastLogin?: string
}

export const tenantConfig: TenantConfig = {
  name: "Orange Côte d'Ivoire",
  sector: 'Télécom',
  size: 'Grande entreprise (500+)',
  plan: 'Pro',
  country: "Côte d'Ivoire",
  benchmarkOptIn: true,
  evaluationPeriod: 'Trimestrielle',
  weightObjectives: 80,
  weightDaily: 20,
}

export const orgTree: OrgNode[] = [
  {
    id: 'dir-1',
    name: 'Direction Générale',
    type: 'direction',
    headcount: 8,
    manager: 'Kouassi A.',
    children: [
      {
        id: 'srv-com',
        name: 'Direction Commerciale',
        type: 'service',
        headcount: 38,
        manager: 'Koné A.',
        children: [
          { id: 'eq-ventes', name: 'Équipe Ventes B2B', type: 'equipe', headcount: 22 },
          { id: 'eq-grands-comptes', name: 'Grands comptes', type: 'equipe', headcount: 16 },
        ],
      },
      {
        id: 'srv-tech',
        name: 'Direction Technique',
        type: 'service',
        headcount: 42,
        manager: 'Ouattara S.',
        children: [
          { id: 'eq-reseau', name: 'Réseau & Infrastructure', type: 'equipe', headcount: 24 },
          { id: 'eq-support', name: 'Support technique', type: 'equipe', headcount: 18 },
        ],
      },
      {
        id: 'srv-rh',
        name: 'Direction RH',
        type: 'service',
        headcount: 12,
        manager: 'Diallo A.',
      },
      {
        id: 'srv-fin',
        name: 'Direction Finance',
        type: 'service',
        headcount: 18,
        manager: 'Traoré L.',
      },
      {
        id: 'srv-mkt',
        name: 'Direction Marketing',
        type: 'service',
        headcount: 14,
        manager: 'Sanogo F.',
      },
      {
        id: 'srv-proj',
        name: 'Direction Projets',
        type: 'service',
        headcount: 18,
        manager: 'Bamba M.',
      },
    ],
  },
]

export const formTemplates: FormTemplate[] = [
  {
    id: 'form-tel',
    name: 'Fiche standard — Télécom',
    sector: 'Télécom',
    version: 'v2.1',
    isActive: true,
    isCustom: false,
    weightObjectives: 80,
    weightDaily: 20,
    criteriaCount: 10,
    lastUpdated: '12 janv. 2025',
  },
  {
    id: 'form-banque',
    name: 'Fiche standard — Banque & Finance',
    sector: 'Banque & Finance',
    version: 'v1.4',
    isActive: false,
    isCustom: false,
    weightObjectives: 80,
    weightDaily: 20,
    criteriaCount: 12,
    lastUpdated: '5 déc. 2024',
  },
  {
    id: 'form-custom',
    name: 'Fiche sur mesure — Commercial OCI',
    sector: 'Télécom',
    version: 'v1.0',
    isActive: true,
    isCustom: true,
    weightObjectives: 75,
    weightDaily: 25,
    criteriaCount: 14,
    lastUpdated: '28 fév. 2025',
  },
]

export const roleLabels: Record<UserRole, string> = {
  admin: 'Admin Entreprise',
  manager: 'Manager / Évaluateur',
  collaborateur: 'Collaborateur',
  viewer: 'Viewer',
}

export const tenantUsers: TenantUser[] = [
  {
    id: 'u1',
    name: 'Aminata Koné',
    email: 'drh@orange.ci',
    role: 'admin',
    department: 'RH',
    jobTitle: 'DRH',
    isActive: true,
    lastLogin: '22 mai 2026',
  },
  {
    id: 'u2',
    name: 'Koné A.',
    email: 'kone.a@orange.ci',
    role: 'manager',
    department: 'Commercial',
    jobTitle: 'Dir. Commerciale',
    isActive: true,
    lastLogin: '21 mai 2026',
  },
  {
    id: 'u3',
    name: 'Ouattara S.',
    email: 'ouattara.s@orange.ci',
    role: 'manager',
    department: 'Technique',
    jobTitle: 'Dir. Technique',
    isActive: true,
    lastLogin: '20 mai 2026',
  },
  {
    id: 'u4',
    name: 'Diallo T.',
    email: 'diallo.t@orange.ci',
    role: 'collaborateur',
    department: 'Technique',
    jobTitle: 'Ingénieur réseau',
    isActive: true,
    lastLogin: '19 mai 2026',
  },
  {
    id: 'u5',
    name: 'Bamba M.',
    email: 'bamba.m@orange.ci',
    role: 'collaborateur',
    department: 'Projets',
    jobTitle: 'Chef de projet',
    isActive: true,
    lastLogin: '18 mai 2026',
  },
  {
    id: 'u6',
    name: 'Consultant Audit',
    email: 'audit@cabinet-partenaire.ci',
    role: 'viewer',
    department: '—',
    jobTitle: 'Observateur externe',
    isActive: true,
    lastLogin: '10 mai 2026',
  },
  {
    id: 'u7',
    name: 'Yao K.',
    email: 'yao.k@orange.ci',
    role: 'collaborateur',
    department: 'Technique',
    jobTitle: 'Technicien support',
    isActive: false,
  },
]

export const sectors = [
  'Télécom',
  'Banque & Finance',
  'Industrie',
  'Services',
  'Santé',
  'Éducation',
  'Commerce',
] as const

export function countOrgNodes(nodes: OrgNode[]): number {
  return nodes.reduce((acc, n) => {
    return acc + 1 + (n.children ? countOrgNodes(n.children) : 0)
  }, 0)
}

export function sumHeadcount(nodes: OrgNode[]): number {
  return nodes.reduce(
    (acc, n) => acc + n.headcount + (n.children ? sumHeadcount(n.children) : 0),
    0,
  )
}
