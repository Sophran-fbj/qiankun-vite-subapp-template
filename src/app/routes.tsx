import { createBrowserRouter, Navigate } from 'react-router'
import { RootLayout } from '@/app/RootLayout'
import { ProtectedRoute } from '@/features/auth/components/ProtectedRoute'
import { LoginPage } from '@/features/auth/pages/LoginPage'
import { DashboardPage } from '@/features/dashboard/pages/DashboardPage'
import { OrdersPage } from '@/features/orders/pages/OrdersPage'
import { SettingsPage } from '@/features/settings/pages/SettingsPage'
import { isInShell } from '@/shared/auth/subAppContext'
import { NotFoundPage } from '@/shared/ui/NotFoundPage'

// 必须是函数 — basename 在 mount 时求值。否则模块初始化时机早于 shell 注入,
// 独立运行模式会拿到错误的 basename。
export function createRouter() {
  const basename = isInShell() ? import.meta.env.VITE_APP_BASENAME || '/orders' : '/'

  return createBrowserRouter(
    [
      { path: '/auth/login', element: <LoginPage /> },
      {
        element: (
          <ProtectedRoute>
            <RootLayout />
          </ProtectedRoute>
        ),
        children: [
          { index: true, element: <Navigate to="/dashboard" replace /> },
          { path: 'dashboard', element: <DashboardPage /> },
          { path: 'orders', element: <OrdersPage /> },
          { path: 'settings', element: <SettingsPage /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
    { basename },
  )
}
