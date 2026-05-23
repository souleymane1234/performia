import {
  loadTenantEmployees,
  type TenantEmployee,
} from '../tenantEmployees'
import {
  getEvaluationState,
  loadEvaluationStates,
  type EvaluationState,
} from '../evaluationState'
import { DEFAULT_TENANT_ID } from '../tenantForms'

export type EvaluationStatus =
  | 'draft'
  | 'in_progress'
  | 'submitted'
  | 'validated'
  | 'closed'

export type EvaluationCampaign = {
  id: string
  name: string
  period: string
  deadline: string
  scope: string
  status: 'active' | 'scheduled' | 'closed'
}

export type EvaluationRow = {
  id: string
  employeeId: string
  collaborator: string
  service: string
  role: string
  evaluator: string
  status: EvaluationStatus
  progress: number
  autoEvalDone: boolean
  managerEvalDone: boolean
  deadline: string
}

export const statusLabels: Record<EvaluationStatus, string> = {
  draft: 'Brouillon',
  in_progress: 'En cours',
  submitted: 'Soumis',
  validated: 'Validé',
  closed: 'Clos',
}

export function getActiveCampaign(tenantId: string = DEFAULT_TENANT_ID): EvaluationCampaign {
  const count = loadTenantEmployees(tenantId).length
  return {
    id: 'camp-t1-2025',
    name: 'Campagne T1 2025',
    period: 'Trimestrielle · Jan–Mar 2025',
    deadline: '31 mars 2025',
    scope: `${count} collaborateur${count > 1 ? 's' : ''} enregistré${count > 1 ? 's' : ''}`,
    status: 'active',
  }
}

function employeeToRow(
  employee: TenantEmployee,
  state: EvaluationState,
): EvaluationRow {
  return {
    id: employee.id,
    employeeId: employee.id,
    collaborator: employee.fullName,
    service: employee.department,
    role: employee.jobTitle,
    evaluator: state.evaluator,
    status: state.status,
    progress: state.progress,
    autoEvalDone: state.autoEvalDone,
    managerEvalDone: state.managerEvalDone,
    deadline: state.deadline,
  }
}

export function getEvaluationsList(tenantId: string = DEFAULT_TENANT_ID): EvaluationRow[] {
  const employees = loadTenantEmployees(tenantId)
  const states = loadEvaluationStates(tenantId)
  return employees.map((emp) =>
    employeeToRow(emp, states[emp.id] ?? getEvaluationState(tenantId, emp.id)),
  )
}

export function getEvaluationStats(tenantId: string = DEFAULT_TENANT_ID) {
  const list = getEvaluationsList(tenantId)
  return {
    total: list.length,
    inProgress: list.filter((e) => e.status === 'in_progress').length,
    submitted: list.filter((e) => e.status === 'submitted').length,
    validated: list.filter((e) => e.status === 'validated').length,
    draft: list.filter((e) => e.status === 'draft').length,
  }
}
