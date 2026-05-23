export type PerformiaField =
  | 'nom'
  | 'matricule'
  | 'service'
  | 'manager'
  | 'fonction'
  | 'email'
  | 'ignore'

export type ExcelColumn = {
  id: string
  header: string
  sampleValues: string[]
}

export type ColumnMapping = Record<PerformiaField, string>

export const performiaFields: { key: PerformiaField; label: string; required?: boolean }[] = [
  { key: 'nom', label: 'Nom & prénoms', required: true },
  { key: 'matricule', label: 'Matricule', required: true },
  { key: 'service', label: 'Direction / Service', required: true },
  { key: 'manager', label: 'Manager (N+1)' },
  { key: 'fonction', label: 'Fonction actuelle' },
  { key: 'email', label: 'Email professionnel' },
  { key: 'ignore', label: '— Ignorer —' },
]

export const mockExcelColumns: ExcelColumn[] = [
  {
    id: 'col-a',
    header: 'Nom complet',
    sampleValues: ['Kouassi Jean-Marc', 'Diallo Aminata', 'Bamba Seydou'],
  },
  {
    id: 'col-b',
    header: 'Matricule',
    sampleValues: ['MAT-2241', 'MAT-1187', 'MAT-3302'],
  },
  {
    id: 'col-c',
    header: 'Departement',
    sampleValues: ['Commercial', 'RH', 'Technique'],
  },
  {
    id: 'col-d',
    header: 'Responsable',
    sampleValues: ['Koné A.', 'Diallo A.', 'Ouattara S.'],
  },
  {
    id: 'col-e',
    header: 'Poste',
    sampleValues: ['Chargé de clientèle', 'DRH', 'Ingénieur réseau'],
  },
  {
    id: 'col-f',
    header: 'Email',
    sampleValues: ['kouassi@orange.ci', 'diallo@orange.ci', 'bamba@orange.ci'],
  },
]

export const defaultMapping: ColumnMapping = {
  nom: 'col-a',
  matricule: 'col-b',
  service: 'col-c',
  manager: 'col-d',
  fonction: 'col-e',
  email: 'col-f',
  ignore: '',
}

export type ImportPreviewRow = {
  nom: string
  matricule: string
  service: string
  manager: string
  fonction: string
}

export const importPreviewRows: ImportPreviewRow[] = [
  {
    nom: 'Kouassi Jean-Marc',
    matricule: 'MAT-2241',
    service: 'Commercial',
    manager: 'Koné A.',
    fonction: 'Chargé de clientèle',
  },
  {
    nom: 'Diallo Aminata',
    matricule: 'MAT-1187',
    service: 'RH',
    manager: 'Diallo A.',
    fonction: 'Chargée de recrutement',
  },
  {
    nom: 'Bamba Seydou',
    matricule: 'MAT-3302',
    service: 'Technique',
    manager: 'Ouattara S.',
    fonction: 'Ingénieur réseau',
  },
  {
    nom: 'Koné Fatou',
    matricule: 'MAT-4410',
    service: 'Finance',
    manager: 'Traoré L.',
    fonction: 'Contrôleur de gestion',
  },
  {
    nom: 'Traoré Ibrahim',
    matricule: 'MAT-5521',
    service: 'Marketing',
    manager: 'Sanogo F.',
    fonction: 'Chef de produit',
  },
]

export const MOCK_FILE_NAME = 'organigramme_oci_2025.xlsx'
export const MOCK_ROW_COUNT = 142
