import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { Platform } from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'

type AuthUser = {
  name: string
  phone: string
}

type AuthContextValue = {
  user: AuthUser | null
  ready: boolean
  signIn: (user: AuthUser) => void
  signOut: () => void
}

const STORAGE_KEY = 'joyride.auth.user'
const AuthContext = createContext<AuthContextValue | null>(null)

async function loadUser(): Promise<AuthUser | null> {
  try {
    if (Platform.OS === 'web' && typeof localStorage !== 'undefined') {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? (JSON.parse(raw) as AuthUser) : null
    }
    const raw = await AsyncStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as AuthUser) : null
  } catch {
    return null
  }
}

async function saveUser(user: AuthUser | null) {
  try {
    if (Platform.OS === 'web' && typeof localStorage !== 'undefined') {
      if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
      else localStorage.removeItem(STORAGE_KEY)
      return
    }
    if (user) await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(user))
    else await AsyncStorage.removeItem(STORAGE_KEY)
  } catch {
    // ignore persistence errors in demo
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let alive = true
    loadUser().then((stored) => {
      if (!alive) return
      setUser(stored)
      setReady(true)
    })
    return () => {
      alive = false
    }
  }, [])

  const signIn = useCallback((next: AuthUser) => {
    setUser(next)
    void saveUser(next)
  }, [])

  const signOut = useCallback(() => {
    setUser(null)
    void saveUser(null)
  }, [])

  const value = useMemo(
    () => ({
      user,
      ready,
      signIn,
      signOut,
    }),
    [user, ready, signIn, signOut],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
