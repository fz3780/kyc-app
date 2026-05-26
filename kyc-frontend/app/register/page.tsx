import { RegisterForm } from '@/components/auth/RegisterForm'

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen justify-center items-center bg-gray-50 px-4 py-12 sm:px-6 lg:px:8">
      <div className="w-full max-w-md space-y-8 bg-white p-8 rounded-2xl shadow-md border border-gray-100">
        <div>
          <h2 className="text-center text-3xl font-bold tracking-tight text-gray-900 ">
            Crear cuenta
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Registro de usuarios para el Sistema kyc
          </p>
        </div>

        <RegisterForm />
      </div>
    </div>
  )
}