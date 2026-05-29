export type SubAppUserProfile = {
  sub?: string
  name?: string
  email?: string
  preferred_username?: string
  [key: string]: unknown
}

type SubAppContext = {
  getAccessToken?: () => Promise<string | undefined>
  getUser?: () => Promise<SubAppUserProfile | undefined>
  ensureToken?: () => Promise<string | undefined>
  onLogout?: () => void
}

const ctx: SubAppContext = {}

export function setSubAppContext(next: SubAppContext) {
  Object.assign(ctx, next)
}

export async function getAccessToken() {
  return ctx.getAccessToken ? await ctx.getAccessToken() : undefined
}

export async function ensureToken() {
  return ctx.ensureToken ? await ctx.ensureToken() : undefined
}

export async function getUserProfile() {
  return ctx.getUser ? await ctx.getUser() : undefined
}

export function requestLogout() {
  ctx.onLogout?.()
}
