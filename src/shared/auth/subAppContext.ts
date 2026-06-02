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
let providedByShell = false

export function setSubAppContext(next: SubAppContext) {
  Object.assign(ctx, next)
  providedByShell = true
}

// 可靠判断当前是否被 shell 接管 — 不依赖 qiankun 插件的 helper,
// 因为 helper 顶层求值的标志在 main 的真实 realm 里可能拿到 undefined。
// 优先看 shell 是否已注入过 props;mount 之前(模块初始化阶段)按路径前缀兜底判断。
export function isInShell() {
  if (providedByShell) return true
  if (typeof window === 'undefined') return false
  return window.location.pathname.startsWith(import.meta.env.VITE_APP_BASENAME || '/orders')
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
