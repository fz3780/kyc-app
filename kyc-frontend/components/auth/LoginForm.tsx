'use client'

import { useState } from "react"
import { useRouter } from "next/navigation"
import { authClient } from "@/lib/auth-client"
import Link from "next/link"

export const LoginForm = () => {
  const router = useRouter()

  const [email, setEmail] = useState<string>('')
  const [password, setPassword] = useState<string>('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState<boolean>(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    setError(null)
    setLoading(true)

    const { data, error: authError } = await authClient.signIn.email({ email, password })

    if (authError) {
      setError(authError.message || 'Correo o contraseña incorrecta. Inténtalo de nuevo')
      setLoading(false)
      return
    }

    router.push('/dashboard')
    router.refresh()
  }

  return (
    <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
      {error && (
        <div className="text-center bg-red-50 rounded-md text-sm text-red-700 p-4 border border-red-200">
          {error}
        </div>
      )}

      <div className="space-y-4">
        <div className="space-y-2 flex flex-col">
          <label className="text-sm font-medium text-gray-700">Correo electrónico</label>
          <input
            type="email"
            placeholder="john.doe@kyc.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 placeholder-gray-500 focus:outline-none sm:text-sm"
            required
          />
        </div>
        
        <div className="space-y-2 flex flex-col">
          <label className="text-sm font-medium text-gray-700">Contraseña</label>
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 placeholder-gray-500 focus:outline-none sm:text-sm"
            required
          />
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <p className="text-right text-sm">
          No tienes cuenta?
          <Link href="/register" className="ml-2 text-blue-500 font-semibold">
            Crea una
          </Link>
        </p>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-md text-sm bg-emerald-600 px-3 py-2 cursor-pointer text-white font-semibold hover:bg-emerald-700 disabled:opacity-50"
        >
          {loading ? 'Iniciando sesión...' : 'Ingresar al sistema'}
        </button>
      </div>
    </form>
  )
}