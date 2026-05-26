'use client'

import { useEffect, useState } from "react"
import { AlertCircle, Loader2, ShieldCheck } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

import { Client, Country, Risk, RiskAlert, RiskLevel } from "@/components/interfaces/client-list.interface"

export default function ClientListPage() {
  const [clients, setClients] = useState<Client[]>([])
  const [loading, setLoading] = useState<boolean>(true)

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/clients`)
        if (!response.ok) throw new Error('Error al obtener los clientes')

        const data = await response.json()
        setClients(data)

      } catch (error) {
        console.error('Error al obtener los clientes.')

      } finally {
        setLoading(false)
      }
    }

    fetchClients()
  }, [])

  const formatCurrency = (amount: string) => {
    return new Intl.NumberFormat('es-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(Number(amount))
  }

  const getRiskBadge = (client: Client) => {
    const riskName = client.risks[0]?.risks_levels?.name || 'bajo'

    switch (riskName.toLowerCase()) {
      case 'bajo':
        return (
          <Badge variant="outline" className="text-green-700">
            Bajo
          </Badge>
        )
      case 'medio':
        return (
          <Badge variant="secondary" className="text-yellow-700">
            Medio
          </Badge>
        )
      case 'alto':
        return (
          <Badge variant="destructive">
            Alto
          </Badge>
        )
      default:
        return <Badge variant="outline">--</Badge>
    }
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-foreground">Clientes Registrados</h2>
        <p className="text-sm text-muted-foreground">
          Listado de todos los clientes registrados y evaluados en el sistema.
        </p>
      </div>

      <Card className="shadow-sm border-t-4 border-t-emerald-600">
        <CardHeader>
          <CardTitle>Base de datos de clientes</CardTitle>
          <CardDescription>Para ver los mensajes de las alertas, dejar el mouse encima de <span className="font-bold">Cant. alertas</span>.</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex flex-col h-32 justify-center items-center text-muted-foreground border rounded-md border-dashed gap-2">
              <Loader2 className="size-6 animate-spin text-primary" />
              <span>Cargando registros...</span>
            </div>
          ) : clients.length === 0 ? (
            <div>
              <div className="flex flex-col h-32 items-center justify-center gap-2 text-muted-foreground border border-dashed rounded-md">
                <p className="text-[14px] font-semibold">No hay clientes registrados todavía.</p>
                <p className="text-[14px]">Usa el formulario para agregar tu primer caso.</p>
              </div>
            </div>
          ) : (
            <div className="border rounded-md overflow-hidden">
              <Table>
                <TableHeader className="bg-emerald-50">
                  <TableRow>
                    <TableHead>Cliente</TableHead>
                    <TableHead>DNI</TableHead>
                    <TableHead>País</TableHead>
                    <TableHead>Actividad económica</TableHead>
                    <TableHead>Origen de fondos</TableHead>
                    <TableHead>Monto mensual</TableHead>
                    <TableHead>Nivel de riesgo</TableHead>
                    <TableHead>Cant. de alertas</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {
                    clients.map(client => {
                      const activeAlertCount = client.risk_alerts?.length || 0

                      return (
                        <TableRow
                          key={client.id}
                          className="hover:bg-muted/30 transition-colors"
                        >
                          <TableCell>{client.name}</TableCell>
                          <TableCell>{client.dni}</TableCell>
                          <TableCell>{client.countries?.isoCode}</TableCell>
                          <TableCell>{client.economicActivity.toLowerCase()}</TableCell>
                          <TableCell>{client.sourceOfFunds.toLowerCase()}</TableCell>
                          <TableCell>{formatCurrency(client.estimatedMonthlyAmount)}</TableCell>
                          <TableCell>{getRiskBadge(client)}</TableCell>
                          <TableCell>
                            {
                              activeAlertCount > 0 ? (
                                <div 
                                  className="cursor-pointer flex justify-center items-center gap-1 bg-destructive/10 text-destructive rounded-full mx-auto w-fit px-2 py-1 text-xs border-destructive/20"
                                  title={client.risk_alerts.map(alert => alert.message).join(', ')}
                                >
                                  <AlertCircle className="size-3 shrink-0" />
                                  {activeAlertCount}
                                </div>
                              ) : (
                                <div 
                                  className="cursor-pointer flex justify-center items-center gap-1 bg-green-500/10 text-green-600 rounded-full mx-auto w-fit px-2 py-1 text-xs border-destructive/20"
                                  title="Sin alertas de riesgos."
                                >
                                  <ShieldCheck className="size-3 shrink-0" />
                                  {activeAlertCount}
                                </div>
                              )
                            }
                          </TableCell>
                        </TableRow>
                      )
                    })
                  }
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}