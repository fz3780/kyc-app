'use client'

import { useState } from "react"
import { useRouter } from "next/navigation"
import { authClient } from "@/lib/auth-client"
import Link from "next/link"

export const RegisterForm = () => {
  const router = useRouter()

  const [name, setName] = useState<string>('')
  const [email, setEmail] = useState<string>('')
  const [password, setPassword] = useState<string>('')
  const [role, setRole] = useState<string>('analista')

  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<boolean>(false)
  const [loading, setLoading] = useState<boolean>(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    setError(null)
    setLoading(true)

    const { data, error: authError } = await authClient.signUp.email({ 
      email, 
      password, 
      name, 
         
    } as any)

    if (authError) {
      setError(authError.message || 'Ocurrió un error al registrar el usuario.')
      setLoading(false)
      return
    }

    setSuccess(true)
    setLoading(false)

    setTimeout(() => {
      router.push('/login')
    }, 2000)
  }

  return (
    <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
      {error && (
        <div className="text-center bg-red-50 rounded-md text-sm text-red-700 p-4 border border-red-200">
          {error}
        </div>
      )}
      
      {success && (
        <div className="text-center bg-green-50 rounded-md text-sm text-green-700 p-4 border border-green-200">
          Usuario registrado con éxito!. Redirigiendo al Login.
        </div>
      )}

      <div className="space-y-4">
        <div className="space-y-2 flex flex-col">
          <label className="text-sm font-medium text-gray-700">Nombre completo</label>
          <input
            type="text"
            placeholder="John Doe"
            value={name}
            onChange={e => setName(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 placeholder-gray-500 focus:outline-none sm:text-sm"
            required
          />
        </div>
        
        <div className="space-y-2 flex flex-col">
          <label className="text-sm font-medium text-gray-700">Correo electrónico</label>
          <input
            type="email"
            placeholder="jhon.doe@google.com"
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
        
        <div className="space-y-2 flex flex-col">
          <label className="text-sm font-medium text-gray-700">Rol del Usuario</label>
          <select
            value={role}
            onChange={e => setRole(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 placeholder-gray-500 focus:outline-none sm:text-sm"
            required
          >
            <option value="analista">Analista</option>
            <option value="admin">Administrador de Sistema</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <p className="text-right text-sm">
          Tienes cuenta?
          <Link href="/login" className="ml-2 text-blue-500 font-semibold">
            Inicia sesión
          </Link>
        </p>
        <button
          type="submit"
          disabled={loading || success}
          className="w-full rounded-md text-sm bg-emerald-600 hover:bg-emerald-700 px-3 py-2 cursor-pointer text-white font-semibold disabled:opacity-50"
        >
          {loading ? 'Registrando...' : 'Registrar usuario'}
        </button>
      </div>
    </form>
  )
}