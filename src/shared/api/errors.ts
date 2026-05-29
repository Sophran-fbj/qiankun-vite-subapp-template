export abstract class ApiError extends Error {
  abstract readonly kind: 'network' | 'auth' | 'business'
}

export class NetworkError extends ApiError {
  readonly kind = 'network'
  readonly status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = 'NetworkError'
    this.status = status
  }
}

export class AuthError extends ApiError {
  readonly kind = 'auth'
  readonly status: 401 | 403

  constructor(status: 401 | 403, message: string) {
    super(message)
    this.name = 'AuthError'
    this.status = status
  }
}

export class BusinessError extends ApiError {
  readonly kind = 'business'
  readonly code: number
  readonly traceId?: string

  constructor(code: number, message: string, traceId?: string) {
    super(message)
    this.name = 'BusinessError'
    this.code = code
    this.traceId = traceId
  }
}
