import { create } from 'zustand'
import type { CurrentUser, RoleCode } from '@/features/auth/types'

type AuthState = {
  user: CurrentUser | null
  isLoading: boolean
  setUser: (user: CurrentUser) => void
  clear: () => void
  setLoading: (loading: boolean) => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: true,
  setUser: (user) => set({ user, isLoading: false }),
  clear: () => set({ user: null, isLoading: false }),
  setLoading: (isLoading) => set({ isLoading }),
}))

export function hasRole(role: RoleCode): boolean {
  return useAuthStore.getState().user?.roles.some((r) => r.code === role) ?? false
}
