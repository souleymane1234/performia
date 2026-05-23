import type { EvaluationStatus } from './mocks/evaluations'

export type EvaluationState = {
  employeeId: string
  status: EvaluationStatus
  progress: number
  autoEvalDone: boolean
  managerEvalDone: boolean
  evaluator: string
  deadline: string
}

function storageKey(tenantId: string) {
  return `performia_evaluation_state_${tenantId}`
}

const defaultStates: Record<string, EvaluationState> = {
  'emp-1000': {
    employeeId: 'emp-1000',
    status: 'in_progress',
    progress: 45,
    autoEvalDone: true,
    managerEvalDone: false,
    evaluator: 'Koné A. · N+1',
    deadline: '31 mars 2025',
  },
  'emp-1001': {
    employeeId: 'emp-1001',
    status: 'submitted',
    progress: 85,
    autoEvalDone: true,
    managerEvalDone: false,
    evaluator: 'Traoré L. · N+1',
    deadline: '31 mars 2025',
  },
  'emp-1002': {
    employeeId: 'emp-1002',
    status: 'validated',
    progress: 100,
    autoEvalDone: true,
    managerEvalDone: true,
    evaluator: 'Ouattara S. · N+1',
    deadline: '31 mars 2025',
  },
  'emp-1005': {
    employeeId: 'emp-1005',
    status: 'validated',
    progress: 100,
    autoEvalDone: true,
    managerEvalDone: true,
    evaluator: 'DG · N+2',
    deadline: '31 mars 2025',
  },
}

export function loadEvaluationStates(tenantId: string): Record<string, EvaluationState> {
  try {
    const raw = localStorage.getItem(storageKey(tenantId))
    if (raw) return JSON.parse(raw) as Record<string, EvaluationState>
  } catch {
    /* ignore */
  }
  localStorage.setItem(storageKey(tenantId), JSON.stringify(defaultStates))
  return { ...defaultStates }
}

export function getEvaluationState(
  tenantId: string,
  employeeId: string,
): EvaluationState {
  const states = loadEvaluationStates(tenantId)
  return (
    states[employeeId] ?? {
      employeeId,
      status: 'draft',
      progress: 0,
      autoEvalDone: false,
      managerEvalDone: false,
      evaluator: '—',
      deadline: '31 mars 2025',
    }
  )
}

export function saveEvaluationState(
  tenantId: string,
  state: EvaluationState,
) {
  const states = loadEvaluationStates(tenantId)
  states[state.employeeId] = state
  localStorage.setItem(storageKey(tenantId), JSON.stringify(states))
}
