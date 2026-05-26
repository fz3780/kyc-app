'use client'

import { Loader2 } from "lucide-react"
import { ChangeEvent, useEffect, useState } from "react"
import { toast } from "sonner"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

import { Country, FormData, ClientCreationResponse } from "@/components/interfaces/client-form.interface"

const FORM_DATA_INICIAL: FormData = {
  countryId: '',
  name: '',
  dni: '',
  economicActivity: '',
  sourceOfFunds: '',
  estimatedMonthlyAmount: '',
  email: '',
  phone: '',
  birthDate: '2000-01-01'
}

export default function ClientFormPage() {
  const [formData, setFormData] = useState<FormData>(FORM_DATA_INICIAL)
  const [countries, setCountries] = useState<Country[]>([])
  const [loading, setLoading] = useState(false)

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev: FormData) => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (name: string, value: string) =>
    setFormData((prev: FormData) => ({ ...prev, [name]: value }))

  const handleSubmit = async (e: ChangeEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)

    try {
      const payload = {
        ...formData,
        countryId: Number(formData.countryId),
        estimatedMonthlyAmount: Number(formData.estimatedMonthlyAmount)
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/clients`, {
        method: 'post',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      })

      if (!response.ok) throw new Error("Error al registrar el cliente.")

      const result: ClientCreationResponse = await response.json()

      // Mostrar las alertas
      if (result.alertsTriggered > 0) {
        toast.warning("Cliente registrado con alertas", {
          description: `Riesgo: ${result.calculatedRisk} | Cantidad de alertas: ${result.alertsTriggered}`
        })
        return
      }

      toast.success('Cliente verificado con éxito', {
        description: 'Riesgo: -- | Cantidad de alertas: --. '
      })

      setFormData(FORM_DATA_INICIAL)

    } catch (error) {
      console.error('Error submitting form:', error)

      toast.error('Ha ocurrido un error en el servidor', {
        description: 'Espere unos instantes e intente de nuevo.'
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const res = await fetch('http://localhost:3001/api/countries')
        if (!res.ok) throw new Error('Error al obtener los paises.')

        const data: Country[] = await res.json()
        setCountries(data)

      } catch (error) {
        console.error('An error has ocurred when fetching countries:', error)
      }
    }

    fetchCountries()
  })

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-foreground">Debida diligencia</h2>
        <p className="text-sm text-muted-foreground">
          Formulario de registro para la captura y evaluación automática de riesgos.
        </p>
      </div>

      <Card className="shadow-sm border-t-4 border-t-emerald-600">
        <CardHeader>
          <CardTitle>Información del Cliente</CardTitle>
          <CardDescription>Los campos marcados con * son requeridos.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="countryId">
                País
                <span className="text-red-700">*</span>
              </Label>
              <Select
                value={formData.countryId}
                onValueChange={val => handleSelectChange('countryId', val)}
                required
              >
                <SelectTrigger id="countryId" className="w-full">
                  <SelectValue placeholder="Seleccione un país" />
                </SelectTrigger>
                <SelectContent>
                  {
                    countries.map(({ id, name, isoCode, phoneCode }) => (
                      <SelectItem
                        key={`${id}-${name}`}
                        value={id.toString()}
                      >
                        ({phoneCode}) {name}
                      </SelectItem>
                    ))
                  }
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">
                Nombre Completo
                <span className="text-red-700">*</span>
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="Jhon Doe"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="dni">
                DNI / Doc. identidad
                <span className="text-red-700">*</span>
              </Label>
              <Input
                id="dni"
                type="text"
                placeholder="1-123-456"
                name="dni"
                value={formData.dni}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="economicActivity">
                Actividad económica
                <span className="text-red-700">*</span>
              </Label>
              <Input
                id="economicActivity"
                type="text"
                placeholder="ej. Abogado, Comerciante..."
                name="economicActivity"
                value={formData.economicActivity}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="sourceOfFunds">
                Origen de los fondos
                <span className="text-red-700">*</span>
              </Label>
              <Input
                id="sourceOfFunds"
                type="text"
                placeholder="ej. Uso de terceros, Salario..."
                name="sourceOfFunds"
                value={formData.sourceOfFunds}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="estimatedMonthlyAmount">
                Monto estimado mensual ($)
                <span className="text-red-700">*</span>
              </Label>
              <Input
                id="estimatedMonthlyAmount"
                type="number"
                placeholder="ej. 12500"
                name="estimatedMonthlyAmount"
                value={formData.estimatedMonthlyAmount}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Correo electrónico</Label>
              <Input
                id="email"
                type="email"
                placeholder="ej. jhon.doe@google.com"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Número de celular</Label>
              <Input
                id="phone"
                type="phone"
                placeholder="ej. 1111-9009"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="birthDate">Fecha de nacimiento</Label>
              <Input
                id="birthDate"
                type="date"
                name="birthDate"
                value={formData.birthDate}
                onChange={handleInputChange}
              />
            </div>

            <div></div>

            <div className="mt-4 lg:col-span-2">
              <Button
                className="w-full gap-2 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 transition-all"
                type="submit"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                  </>
                ) : (
                  <span className="font-bold">Evaluar y guardar</span>
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}