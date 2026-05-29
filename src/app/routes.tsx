import { createBrowserRouter, Navigate } from 'react-router'
import { qiankunWindow } from 'vite-plugin-qiankun/dist/helper'
import { RootLayout } from '@/app/RootLayout'
import { ProtectedRoute } from '@/features/auth/components/ProtectedRoute'
import { LoginPage } from '@/features/auth/pages/LoginPage'
import { DashboardPage } from '@/features/dashboard/pages/DashboardPage'
import { OrdersPage } from '@/features/orders/pages/OrdersPage'
import { SettingsPage } from '@/features/settings/pages/SettingsPage'
import { NotFoundPage } from '@/shared/ui/NotFoundPage'

const basename = qiankunWindow.__POWERED_BY_QIANKUN__ ? import.meta.env.VITE_APP_BASENAME || '/orders' : '/'

export const router = createBrowserRouter(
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
