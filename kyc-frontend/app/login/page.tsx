import { LoginForm } from "@/components/auth/LoginForm"

export default function LoginPage() {

  return (
    <div className="flex min-h-screen justify-center items-center bg-gray-50 px-4 py-12 sm:px-6 lg:px:8">
      <div className="w-full max-w-md space-y-8 bg-white p-8 rounded-2xl shadow-md border border-gray-100">
        <div>
          <h2 className="text-center text-3xl font-bold tracking-tight text-gray-900 ">
            Sistema KYC
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Módulo básico de Debida Diligencia
          </p>
        </div>

        <LoginForm />
      </div>
    </div>
  )
}