"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

export type UserType = "personal" | "aluno"

export interface User {
  id: string
  name: string
  email: string
  type: UserType
  avatar?: string
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string, type: UserType) => Promise<boolean>
  logout: () => void
}

// Mock users for demo
const mockUsers = [
  {
    id: "1",
    name: "Carlos Silva",
    email: "personal@demo.com",
    password: "demo123",
    type: "personal" as UserType,
    avatar: "/personal-trainer.png",
  },
  {
    id: "2",
    name: "Ana Costa",
    email: "aluno@demo.com",
    password: "demo123",
    type: "aluno" as UserType,
    avatar: "/diverse-fitness-student.png",
  },
]

export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: async (email: string, password: string, type: UserType) => {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 800))

        const user = mockUsers.find((u) => u.email === email && u.password === password && u.type === type)

        if (user) {
          const { password: _, ...userWithoutPassword } = user
          set({ user: userWithoutPassword, isAuthenticated: true })
          return true
        }

        return false
      },
      logout: () => {
        set({ user: null, isAuthenticated: false })
      },
    }),
    {
      name: "auth-storage",
    },
  ),
)
