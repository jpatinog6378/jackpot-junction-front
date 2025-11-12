import React, { useState, type FormEvent } from 'react'
import { useAuth } from '../contexts/AuthContext'
import type { LoginResponse } from '../services/authService'

export default function Login() {
  const { login } = useAuth()
  const [username, setUsername] = useState<string>('')
  const [password, setPassword] = useState<string>('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [remember, setRemember] = useState<boolean>(false)

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError(null)

    if (!username.trim() || !password) {
      setError('Username and password are required')
      return
    }

    setLoading(true)
    try {
      const res: LoginResponse | null = await login({ username, password })

      if (res?.success) {
        // ✅ Token saved by AuthProvider — redirect logic can be added here if needed.
        console.log('Login successful')
      } else {
        setError(res?.message || 'Login failed')
      }
    } catch {
      setError('Network error, please try again later')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-2xl font-semibold mb-2">Welcome back</h2>
      <p className="text-sm text-gray-500 mb-6">Sign in with your account to continue</p>

      <form onSubmit={submit} className="space-y-4">
        <label className="block">
          <span className="text-xs text-gray-600">Username</span>
          <input
            autoFocus
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="mt-1 block w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
            placeholder="your_username"
            aria-label="username"
          />
        </label>

        <label className="block">
          <div className="flex justify-between items-center">
            <span className="text-xs text-gray-600">Password</span>
            <a className="text-xs text-blue-600 hover:underline" href="#">
              Forgot password?
            </a>
          </div>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 block w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
            placeholder="••••••••"
            aria-label="password"
          />
        </label>

        <div className="flex items-center justify-between">
          <label className="inline-flex items-center text-sm">
            <input
              type="checkbox"
              className="form-checkbox h-4 w-4"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            />
            <span className="ml-2">Remember me</span>
          </label>
          <button type="button" className="text-sm text-gray-500 hover:underline">
            Don’t have an account?
          </button>
        </div>

        {error && (
          <div role="alert" className="text-sm text-red-600">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full mt-2 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-blue-400 text-white font-medium shadow-md hover:from-blue-600 disabled:opacity-60"
        >
          {loading ? (
            <span className="inline-flex items-center gap-2">
              <svg
                className="animate-spin h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden
              >
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
              Signing in...
            </span>
          ) : (
            'Sign in'
          )}
        </button>
      </form>

      <div className="mt-4 text-xs text-gray-400">
        By signing in, you agree to our{' '}
        <a className="text-blue-600 underline" href="#">
          Terms of Service
        </a>
        .
      </div>
    </div>
  )
}
