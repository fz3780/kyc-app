'use client'

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"

import { cn } from "@/lib/utils"
import { Form, Home, LogOut, ShieldCheck, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathName = usePathname()
  const router = useRouter()

  const menuItems = [
    { name: 'Panel inicial', href: '/dashboard', icon: Home },
    { name: 'Formulario de registro', href: '/dashboard/client-form', icon: Form },
    { name: 'Listado de clientes', href: '/dashboard/client-list', icon: Users }
  ]

  const handleLogout = () => router.push('/login')

  return (
    <div className="flex h-screen w-screen bg-background">
      {/* sidebar */}
      <aside className="hidden md:flex h-full w-64 flex-col bg-card text-card-foreground border-r">
        <div className="flex h-16 items-center px-6 gap-4 font-semibold border-b-2 border-emerald-400">
          <ShieldCheck />
          <div className="flex flex-col">
            <h1 className="text-lg font-bold leading-none tracking-wider">Kyc App</h1>
            <p className="mt-0.5 text-[12px] text-muted-foreground italic">Panel de control</p>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map(({ icon, href, name }) => {
            const isActive = pathName.endsWith(href)
            const Icon = icon

            return (
              <Link
                key={href}
                href={href}
                className=""
              >
                <Button
                  variant={isActive ? 'secondary' : 'ghost'}
                  className={cn(
                    "w-full gap-2 justify-start h-10 text-sm transition-all cursor-pointer",
                    isActive && 'bg-emerald-100'
                  )}
                >
                  <Icon className={cn('size-4', isActive ? 'text-primary' : 'text-muted-foreground')} />
                  {name}
                </Button>
              </Link>
            )
          })}
        </nav>

        {/* perfil del usuario */}
        <div className="p-4 border-t">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="w-full h-12 px-2 gap-4 hover:hover:bg-emerald-100 cursor-pointer">
                <Avatar className='size-8 border'>
                  <AvatarImage src='#' />
                  <AvatarFallback className='font-bold text-primary text-xs'>
                    FZ
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col text-left flex-1 overflow-hidden">
                  <span className="text-[14px] font-semibold leading-none truncate">Fabián Zambrano</span>
                  <span className="text-[12px] text-muted-foreground truncate">Analista</span>
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 p-2">
              <DropdownMenuLabel className="flex flex-col text-foreground">
                  <span className="text-[14px]">Fabián Zambrano</span> 
                  <span className="text-[12px]">Analista</span>
                </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout}>
                <LogOut className="size-4" />
                Cerrar sesión
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </aside>

      <div className="flex flex-1 flex-col overflow-hidden">
        <main className=" flex-1 overflow-y-auto bg-muted/20 p-6 md:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}