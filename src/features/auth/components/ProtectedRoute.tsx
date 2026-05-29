import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router'
import { qiankunWindow } from 'vite-plugin-qiankun/dist/helper'
import { requestLogout } from '@/shared/auth/subAppContext'
import { useAuthStore } from '@/shared/stores/authStore'

type ProtectedRouteProps = {
  children: ReactNode
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const user = useAuthStore((s) => s.user)
  const isLoading = useAuthStore((s) => s.isLoading)
  const location = useLocation()

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p className="text-sm text-muted-foreground">Loading session...</p>
      </div>
    )
  }

  if (!user) {
    if (qiankunWindow.__POWERED_BY_QIANKUN__) {
      requestLogout()
      return null
    }
    const returnTo = location.pathname + location.search
    return <Navigate to={`/auth/login?returnTo=${encodeURIComponent(returnTo)}`} replace />
  }

  return <>{children}</>
}
