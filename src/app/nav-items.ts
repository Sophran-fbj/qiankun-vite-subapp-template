import { BarChart3, ClipboardList, Settings } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type NavItem = {
  label: string
  icon: LucideIcon
  path: string
}

export type NavGroup = {
  label: string
  items: NavItem[]
}

export function isPathActive(pathname: string, target: string) {
  return pathname === target || pathname.startsWith(`${target}/`)
}

export function findBestNavItemMatch(items: NavItem[], pathname: string): NavItem | null {
  let bestMatch: NavItem | null = null

  for (const item of items) {
    if (pathname === item.path) return item
    if (isPathActive(pathname, item.path)) {
      if (!bestMatch || item.path.length > bestMatch.path.length) bestMatch = item
    }
  }

  return bestMatch
}

export const navGroups: NavGroup[] = [
  {
    label: 'Workspace',
    items: [
      { label: 'Dashboard', path: '/dashboard', icon: BarChart3 },
      { label: 'Orders', path: '/orders', icon: ClipboardList },
      { label: 'Settings', path: '/settings', icon: Settings },
    ],
  },
]
