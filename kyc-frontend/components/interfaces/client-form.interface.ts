export interface Country {
  id: number
  name: string
  isoCode: string
  phoneCode: string
}

export interface ClientCreationResponse {
  id: number
  countryId: number
  name: string
  dni: string
  economicActivity: string
  sourceOfFunds: string
  estimatedMonthlyAmount: string
  email?: string
  phone?: string
  birthDate?: string
  calculatedRisk: 'Bajo' | 'Medio' | 'Alto'
  alertsTriggered: number
}

export interface FormData {
  countryId: string
  name: string
  dni: string
  economicActivity: string
  sourceOfFunds: string
  estimatedMonthlyAmount: string
  email: string
  phone: string
  birthDate: string
}