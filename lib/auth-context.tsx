"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

export type UserRole = "patient" | "doctor" | "pharmacy" | "laboratory" | "admin"

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  avatar?: string
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string, role?: UserRole) => Promise<void>
  signup: (email: string, password: string, name: string, role: UserRole) => Promise<void>
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const MOCK_USERS = {
  "admin@smarthealth.com": { password: "admin123", role: "admin" as UserRole, name: "Administrateur" },
  "doctor@smarthealth.com": { password: "doctor123", role: "doctor" as UserRole, name: "Dr. Martin" },
  "patient@smarthealth.com": { password: "patient123", role: "patient" as UserRole, name: "Jean Dupont" },
  "pharmacy@smarthealth.com": { password: "pharmacy123", role: "pharmacy" as UserRole, name: "Pharmacie Centrale" },
  "lab@smarthealth.com": { password: "lab123", role: "laboratory" as UserRole, name: "Laboratoire Médical" },
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem("smarthealth_user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string, role?: UserRole) => {
    setIsLoading(true)
    try {
      // Mock API call - replace with actual API
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const mockUserData = MOCK_USERS[email as keyof typeof MOCK_USERS]

      if (!mockUserData || mockUserData.password !== password) {
        throw new Error("Invalid credentials")
      }

      const mockUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        name: mockUserData.name,
        role: mockUserData.role,
      }

      setUser(mockUser)
      localStorage.setItem("smarthealth_user", JSON.stringify(mockUser))
    } finally {
      setIsLoading(false)
    }
  }

  const signup = async (email: string, password: string, name: string, role: UserRole) => {
    setIsLoading(true)
    try {
      // Mock API call - replace with actual API
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const mockUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        name,
        role,
      }

      setUser(mockUser)
      localStorage.setItem("smarthealth_user", JSON.stringify(mockUser))
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("smarthealth_user")
  }

  return <AuthContext.Provider value={{ user, login, signup, logout, isLoading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
