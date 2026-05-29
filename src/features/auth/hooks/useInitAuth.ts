import { useEffect } from 'react'
import { qiankunWindow } from 'vite-plugin-qiankun/dist/helper'
import type { CurrentUser } from '@/features/auth/types'
import { getUserProfile } from '@/shared/auth/subAppContext'
import { useAuthStore } from '@/shared/stores/authStore'

const BYPASS_AUTH = import.meta.env.VITE_BYPASS_AUTH === 'true'

const MOCK_USER: CurrentUser = {
  id: 'mock-user-001',
  email: 'admin@example.com',
  displayName: 'Template Admin',
  status: 'active',
  roles: [
    {
      code: 'admin',
      name: 'Admin',
      description: 'Local template administrator',
      isBuiltin: true,
    },
  ],
  createdAt: new Date().toISOString(),
}

function profileToUser(profile: Awaited<ReturnType<typeof getUserProfile>>): CurrentUser {
  const email = (profile?.email as string | undefined) ?? 'unknown@example.com'
  const name =
    (profile?.name as string | undefined) ??
    (profile?.preferred_username as string | undefined) ??
    email

  return {
    id: (profile?.sub as string | undefined) ?? 'unknown',
    email,
    displayName: name,
    status: 'active',
    roles: [],
    createdAt: new Date().toISOString(),
  }
}

export function useInitAuth() {
  const setUser = useAuthStore((s) => s.setUser)
  const clear = useAuthStore((s) => s.clear)

  useEffect(() => {
    let cancelled = false

    async function init() {
      if (qiankunWindow.__POWERED_BY_QIANKUN__) {
        const profile = await getUserProfile().catch(() => undefined)
        if (!cancelled && profile) setUser(profileToUser(profile))
        if (!cancelled && !profile) clear()
        return
      }

      if (BYPASS_AUTH) {
        setUser(MOCK_USER)
        return
      }

      if (!cancelled) clear()
    }

    void init()
    return () => {
      cancelled = true
    }
  }, [setUser, clear])
}
