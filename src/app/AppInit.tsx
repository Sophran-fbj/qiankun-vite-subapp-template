import type { ReactNode } from 'react'
import { useInitAuth } from '@/features/auth/hooks/useInitAuth'

type AppInitProps = {
  children: ReactNode
}

export function AppInit({ children }: AppInitProps) {
  useInitAuth()
  return <>{children}</>
}
