import { importPreviewRows } from './mocks/excelImport'
import { DEFAULT_TENANT_ID } from './tenantForms'

export type TenantEmployee = {
  id: string
  tenantId: string
  fullName: string
  matricule: string
  department: string
  jobTitle: string
  experienceYears: number
  category: string
  manager: string
  email?: string
  hiredAt?: string
}

function storageKey(tenantId: string) {
  return `performia_tenant_employees_${tenantId}`
}

function defaultEmployees(tenantId: string): TenantEmployee[] {
  const base = importPreviewRows.map((row, i) => ({
    id: `emp-${1000 + i}`,
    tenantId,
    fullName: row.nom,
    matricule: row.matricule,
    department: row.service,
    jobTitle: row.fonction,
    experienceYears: 3 + (i % 5),
    category: i % 2 === 0 ? 'Agent de maîtrise' : 'Technicien supérieur',
    manager: row.manager,
    email: `${row.nom.split(' ')[0].toLowerCase()}@orange.ci`,
  }))

  return [
    ...base,
    {
      id: 'emp-1005',
      tenantId,
      fullName: 'Koné Aminata',
      matricule: 'MAT-5520',
      department: 'Commercial',
      jobTitle: 'Dir. Commerciale',
      experienceYears: 12,
      category: 'Cadre dirigeant',
      manager: 'DG',
      email: 'kone.a@orange.ci',
    },
    {
      id: 'emp-1006',
      tenantId,
      fullName: 'Coulibaly Rokiatou',
      matricule: 'MAT-6612',
      department: 'RH',
      jobTitle: 'Chargée de recrutement',
      experienceYears: 5,
      category: 'Agent de maîtrise',
      manager: 'Diallo A.',
      email: 'coulibaly.r@orange.ci',
    },
  ]
}

export function loadTenantEmployees(tenantId: string): TenantEmployee[] {
  try {
    const raw = localStorage.getItem(storageKey(tenantId))
    if (raw) return JSON.parse(raw) as TenantEmployee[]
  } catch {
    /* ignore */
  }
  const defaults = defaultEmployees(tenantId)
  saveTenantEmployees(tenantId, defaults)
  return defaults
}

export function saveTenantEmployees(tenantId: string, employees: TenantEmployee[]) {
  localStorage.setItem(storageKey(tenantId), JSON.stringify(employees))
}

export function getTenantEmployee(
  tenantId: string,
  employeeId: string,
): TenantEmployee | null {
  return loadTenantEmployees(tenantId).find((e) => e.id === employeeId) ?? null
}

export function addTenantEmployee(
  tenantId: string,
  data: Omit<TenantEmployee, 'id' | 'tenantId'>,
): TenantEmployee {
  const employee: TenantEmployee = {
    ...data,
    id: `emp-${Date.now()}`,
    tenantId,
  }
  const list = loadTenantEmployees(tenantId)
  list.push(employee)
  saveTenantEmployees(tenantId, list)
  return employee
}

export function updateTenantEmployee(
  tenantId: string,
  employeeId: string,
  patch: Partial<TenantEmployee>,
) {
  const list = loadTenantEmployees(tenantId).map((e) =>
    e.id === employeeId ? { ...e, ...patch } : e,
  )
  saveTenantEmployees(tenantId, list)
}

export function removeTenantEmployee(tenantId: string, employeeId: string) {
  const list = loadTenantEmployees(tenantId).filter((e) => e.id !== employeeId)
  saveTenantEmployees(tenantId, list)
}

export function bulkImportEmployees(
  tenantId: string,
  rows: Omit<TenantEmployee, 'id' | 'tenantId'>[],
): number {
  const existing = loadTenantEmployees(tenantId)
  const matricules = new Set(existing.map((e) => e.matricule))
  const added: TenantEmployee[] = []

  for (const row of rows) {
    if (matricules.has(row.matricule)) continue
    const employee: TenantEmployee = {
      ...row,
      id: `emp-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      tenantId,
    }
    added.push(employee)
    matricules.add(row.matricule)
  }

  saveTenantEmployees(tenantId, [...existing, ...added])
  return added.length
}

export type CollaboratorDisplayProfile = {
  fullName: string
  matricule: string
  department: string
  jobTitle: string
  experienceYears: number
  category: string
  manager: string
  email: string
}

export function employeeToProfile(employee: TenantEmployee): CollaboratorDisplayProfile {
  return {
    fullName: employee.fullName,
    matricule: employee.matricule,
    department: employee.department,
    jobTitle: employee.jobTitle,
    experienceYears: employee.experienceYears,
    category: employee.category,
    manager: employee.manager,
    email: employee.email ?? '—',
  }
}

export { DEFAULT_TENANT_ID }
