import { create } from 'zustand'
import { supabase } from '@/lib/supabase'

export interface User {
  id: string
  email: string
  user_metadata?: Record<string, any>
}

interface AuthStore {
  user: User | null
  loading: boolean
  error: string | null
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  resetPassword: (email: string) => Promise<void>
  checkAuth: () => Promise<void>
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  loading: false,
  error: null,

  checkAuth: async () => {
    try {
      set({ loading: true })
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        set({
          user: {
            id: user.id,
            email: user.email || '',
            user_metadata: user.user_metadata,
          },
          error: null,
        })
      }
    } catch (error) {
      set({ error: 'Failed to check authentication' })
    } finally {
      set({ loading: false })
    }
  },

  login: async (email: string, password: string) => {
    try {
      set({ loading: true, error: null })
      const { data: { user }, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })
      if (error) throw error
      if (user) {
        set({
          user: {
            id: user.id,
            email: user.email || '',
            user_metadata: user.user_metadata,
          },
        })
      }
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Login failed' })
      throw error
    } finally {
      set({ loading: false })
    }
  },

  register: async (email: string, password: string) => {
    try {
      set({ loading: true, error: null })
      const { data: { user }, error } = await supabase.auth.signUp({
        email,
        password,
      })
      if (error) throw error
      if (user) {
        set({
          user: {
            id: user.id,
            email: user.email || '',
            user_metadata: user.user_metadata,
          },
        })
      }
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Registration failed' })
      throw error
    } finally {
      set({ loading: false })
    }
  },

  logout: async () => {
    try {
      set({ loading: true, error: null })
      await supabase.auth.signOut()
      set({ user: null })
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Logout failed' })
      throw error
    } finally {
      set({ loading: false })
    }
  },

  resetPassword: async (email: string) => {
    try {
      set({ loading: true, error: null })
      const { error } = await supabase.auth.resetPasswordForEmail(email)
      if (error) throw error
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Password reset failed' })
      throw error
    } finally {
      set({ loading: false })
    }
  },
}))
