'use client'
import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react'
import {
  login as authLogin,
  registerPlayer,
  registerCompany,
  logout as authLogout,
  getCurrentUser,
  RegisterPlayerData,
  RegisterCompanyData,
} from '@/services/auth.service'
import { User } from '@/data/users'

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  register: (data: RegisterPlayerData | RegisterCompanyData, role: 'player' | 'company_admin') => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    const storedToken = localStorage.getItem('token')
    if (storedUser && storedToken) {
      try {
        setUser(JSON.parse(storedUser))
      } catch {
        localStorage.removeItem('user')
        localStorage.removeItem('token')
      }
    }
    setIsLoading(false)
  }, [])

  const login = useCallback(async (email: string, password: string) => {
    const response = await authLogin(email, password)
    localStorage.setItem('token', response.token)
    localStorage.setItem('user', JSON.stringify(response.user))
    setUser(response.user)
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    authLogout()
  }, [])

  const register = useCallback(async (data: RegisterPlayerData | RegisterCompanyData, role: 'player' | 'company_admin') => {
    let response: { user: User; token: string }
    if (role === 'player') {
      response = await registerPlayer(data as RegisterPlayerData)
    } else {
      response = await registerCompany(data as RegisterCompanyData)
    }
    localStorage.setItem('token', response.token)
    localStorage.setItem('user', JSON.stringify(response.user))
    setUser(response.user)
  }, [])

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    logout,
    register,
  }

  return React.createElement(AuthContext.Provider, { value }, children)
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
