import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import { apiRequest, setCsrfToken } from '@/lib/api'

export interface AuthUser {
  id: number
  name: string
  email: string
}

interface AuthContextValue {
  user: AuthUser | null
  authLoading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  checkAuth: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [authLoading, setAuthLoading] = useState<boolean>(true)

  const checkAuth = useCallback(async () => {
    try {
      setAuthLoading(true)
      const res = await apiRequest<{ user: AuthUser }>('/api/me')
      setUser(res.user)
    } catch {
      setUser(null)
    } finally {
      setAuthLoading(false)
    }
  }, [])

  useEffect(() => {
    void checkAuth()
  }, [checkAuth])

  const login = async (email: string, password: string) => {
    const res = await apiRequest<{ user: AuthUser; csrfToken?: string }>(
      '/api/login',
      {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      },
    )
    setCsrfToken(res.csrfToken)
    setUser(res.user)
  }

  const logout = async () => {
    try {
      const res = await apiRequest<{ csrfToken?: string }>('/api/logout', {
        method: 'POST',
      })
      setCsrfToken(res.csrfToken)
    } finally {
      setUser(null)
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        authLoading,
        login,
        logout,
        checkAuth,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}

