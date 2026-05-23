import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

const STORAGE_KEY = 'performia_session'

export type AuthUser = {
  email: string
  name: string
  role: string
  company: string
  tenantId: string
}

type AuthContextValue = {
  user: AuthUser | null
  isAuthenticated: boolean
  login: (email: string, password: string) => { ok: true } | { ok: false; error: string }
  logout: () => void
}

const MOCK_CREDENTIALS = {
  email: 'drh@orange.ci',
  password: 'performia2025',
}

const MOCK_USER: AuthUser = {
  email: MOCK_CREDENTIALS.email,
  name: 'Aminata Koné',
  role: 'DRH',
  company: "Orange Côte d'Ivoire",
  tenantId: 'tenant-orange-ci',
}

const AuthContext = createContext<AuthContextValue | null>(null)

function readStoredUser(): AuthUser | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw) as AuthUser
  } catch {
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(readStoredUser)

  const login = useCallback((email: string, password: string) => {
    const normalized = email.trim().toLowerCase()
    if (
      normalized !== MOCK_CREDENTIALS.email ||
      password !== MOCK_CREDENTIALS.password
    ) {
      return { ok: false as const, error: 'Email ou mot de passe incorrect.' }
    }
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(MOCK_USER))
    setUser(MOCK_USER)
    return { ok: true as const }
  }, [])

  const logout = useCallback(() => {
    sessionStorage.removeItem(STORAGE_KEY)
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: user !== null,
      login,
      logout,
    }),
    [user, login, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

export const demoCredentials = MOCK_CREDENTIALS
