import { toast } from 'sonner'
import { ensureToken, getAccessToken, requestLogout } from '@/shared/auth/subAppContext'
import { AuthError, BusinessError, NetworkError } from './errors'

type RequestOptions = {
  headers?: Record<string, string>
  idempotencyKey?: string
  silent?: boolean
  signal?: AbortSignal
}

type HttpConfig = {
  baseURL: string
}

type ApiResponse<T> = {
  code: number
  msg: string
  traceId?: string
  data: T
}

function createHttp(config: HttpConfig) {
  async function send(
    method: 'GET' | 'POST' | 'PUT' | 'DELETE',
    url: string,
    body: unknown,
    init: RequestOptions | undefined,
    token: string | undefined,
  ) {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...init?.headers,
    }
    if (token) headers.Authorization = `Bearer ${token}`
    if (method !== 'GET') {
      headers['Idempotency-Key'] = init?.idempotencyKey ?? crypto.randomUUID()
    }

    return fetch(config.baseURL + url, {
      method,
      credentials: 'include',
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: init?.signal,
    })
  }

  async function request<T>(
    method: 'GET' | 'POST' | 'PUT' | 'DELETE',
    url: string,
    body?: unknown,
    init?: RequestOptions,
  ): Promise<T> {
    let response: Response
    try {
      response = await send(method, url, body, init, await getAccessToken())
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') throw err
      if (!init?.silent) toast.error('网络连接失败，请检查网络后重试')
      throw new NetworkError(0, '网络连接失败')
    }

    // token 过期就续期重试一次,续不上才让主应用统一重登
    if (response.status === 401) {
      const fresh = await ensureToken().catch(() => undefined)
      if (fresh) {
        try {
          response = await send(method, url, body, init, fresh)
        } catch (err) {
          if (err instanceof DOMException && err.name === 'AbortError') throw err
          if (!init?.silent) toast.error('网络连接失败，请检查网络后重试')
          throw new NetworkError(0, '网络连接失败')
        }
      }
      if (response.status === 401) {
        requestLogout()
        throw new AuthError(401, '未登录或登录已过期')
      }
    }

    if (response.status === 403) {
      if (!init?.silent) toast.error('无权限执行此操作')
      throw new AuthError(403, '无权限')
    }

    if (response.status >= 500) {
      if (!init?.silent) toast.error('服务器开小差了，请稍后再试')
      // Wire this branch to your observability platform if you need trace reporting.
      console.error('[http] 5xx', { url, status: response.status })
      throw new NetworkError(response.status, `服务器错误 ${response.status}`)
    }

    if (!response.ok) {
      if (!init?.silent) toast.error(`请求失败：HTTP ${response.status}`)
      throw new NetworkError(response.status, `HTTP ${response.status}`)
    }

    const json: ApiResponse<T> = await response.json()

    if (json.code !== 0) {
      // 部分业务失败码会放在 2xx 响应体里(code !== 0),必须读 code 判定,不能只看 HTTP 状态
      if (!init?.silent) toast.error(json.msg)
      throw new BusinessError(json.code, json.msg, json.traceId)
    }

    return json.data
  }

  return {
    get: <T>(url: string, init?: RequestOptions) => request<T>('GET', url, undefined, init),
    post: <T>(url: string, body?: unknown, init?: RequestOptions) =>
      request<T>('POST', url, body, init),
    put: <T>(url: string, body?: unknown, init?: RequestOptions) =>
      request<T>('PUT', url, body, init),
    delete: <T>(url: string, init?: RequestOptions) => request<T>('DELETE', url, undefined, init),
  }
}

export const http = createHttp({
  // 调用方一般直接写 '/api/...' 绝对路径,baseURL 默认空串避免重复拼前缀;
  // 本地若要直连别的 BFF(跳过 vite proxy),在 .env.local 设 VITE_API_BASE 覆盖
  baseURL: import.meta.env.VITE_API_BASE || '',
})
