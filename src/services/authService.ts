const API_BASE = import.meta.env.VITE_API_BASE || ''

// ---- Shared types ----
export interface ApiResponse<T = any> {
  success: boolean
  message?: string
  data?: T
}

export interface LoginCredentials {
  username: string
  password: string
}

export interface LoginResponse {
  success: boolean
  message?: string
  data?: {
    token: string
    userId: string
    username: string
  }
}

// ---- Generic fetch helper ----
async function request<T = any>(path: string, options: RequestInit = {}): Promise<T | null> {
  const res = await fetch(API_BASE + path, options)
  try {
    return (await res.json()) as T
  } catch {
    return null
  }
}

// ---- Login ----
export async function loginService(credentials: LoginCredentials): Promise<LoginResponse | null> {
  return request<LoginResponse>('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  })
}

// ---- Register ----
export async function registerService<T = any>(payload: Record<string, unknown>): Promise<ApiResponse<T> | null> {
  return request<ApiResponse<T>>('/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
}

// ---- Fetch with JWT ----
export async function fetchWithAuth<T = any>(path: string, opts: RequestInit = {}): Promise<T | null> {
  const token = localStorage.getItem('jwt_token')
  const headers: Record<string, string> = { ...(opts.headers as Record<string, string> || {}) }

  if (token) headers['Authorization'] = `Bearer ${token}`

  return request<T>(path, { ...opts, headers })
}
