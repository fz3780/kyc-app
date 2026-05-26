export interface Country {
  id: number
  name: string
  isoCode: string
  phoneCode: string
}

export interface RiskLevel {
  id: number
  name: string
}

export interface Risk {
  id: number
  clientId: number
  riskLevelId: number
  evaluatedAt: string
  risks_levels: RiskLevel
}

export interface RiskAlert {
  id: number
  clientId: number
  riskAlertTypeId: number
  message: string
  isActive: boolean
}

export interface Client {
  id: number
  countryId: number
  name: string
  dni: string
  economicActivity: string
  sourceOfFunds: string
  estimatedMonthlyAmount: string
  email: string
  phone: string
  birthDate: string
  countries: Country
  risks: Risk[]
  risk_alerts: RiskAlert[]
}