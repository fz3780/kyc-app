import type { Metadata } from "next"
import { Montserrat } from "next/font/google"
import { Toaster } from "sonner"

import "./globals.css"


export const metadata: Metadata = {
  title: "Sistema KYC - Módulo de Debida Diligencia",
  description: "Lleva el control de todos tus clientes, evaluandolos de forma segura y rápida.",
}

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-sans'
})

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col">
        {children}
        <Toaster position="top-right" richColors duration={6000} />
      </body>
    </html>
  )
}
