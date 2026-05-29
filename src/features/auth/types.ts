export type RoleCode = 'admin' | 'operator'

export type Role = {
  code: RoleCode
  name: string
  description: string
  isBuiltin: boolean
}

export type CurrentUser = {
  id: string
  email: string
  displayName: string
  status: 'active' | 'disabled'
  roles: Role[]
  createdAt: string
}
