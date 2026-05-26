import { MonitorCog } from "lucide-react"

export default function DashboardPage() {

  return (
    <div className="h-full flex flex-col gap-4 justify-center items-center text-center">
      <MonitorCog size={32} />
      <h1 className="font-bold text-2xl lg:text-5xl">
        Bienvenido al Sistema KYC!
      </h1>
      <p className="text-sm lg:text-lg">
        Puedes navegar por el Panel de Control para gestionar la creación y visualización de los clientes.
      </p>
    </div>
  )
}