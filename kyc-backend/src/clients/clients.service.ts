import { BadRequestException, Injectable } from '@nestjs/common'

import { PrismaService } from '../prisma/prisma.service'
import { CreateClientDto } from './dto/create-client.dto'

interface NewAlerts {
  clientId: number
  riskAlertTypeId: number
  message: string
}

type RiskLevel = 'Bajo' | 'Medio' | 'Alto'

@Injectable()
export class ClientsService {
  constructor(private readonly prisma: PrismaService) { }

  async create(createClientDto: CreateClientDto) {
    const { countryId, economicActivity, sourceOfFunds, estimatedMonthlyAmount, email, phone, birthDate } = createClientDto

    // Validar el país
    const country = await this.prisma.countries.findUnique({ where: { id: countryId } })

    if (!country) throw new BadRequestException('El país ingresado no existe.')

    // Evaluación de riesgo automatica -> isForeign + isHighCash = High risk
    const isForeign = country.isoCode !== 'PAN'
    const isHighCash = sourceOfFunds.toLowerCase() === 'efectivo' && estimatedMonthlyAmount >= 10000

    let riskName: RiskLevel = 'Bajo'

    if (isForeign && isHighCash) {
      riskName = 'Alto'
    } else if (isForeign || isHighCash) {
      riskName = 'Medio'
    }

    const riskLevel = await this.prisma.risks_levels.findUnique({ where: { name: riskName } })

    return await this.prisma.$transaction(async ts => {
      const client = await ts.clients.create({
        data: {
          ...createClientDto,
          countryId: country.id,
          birthDate: birthDate ? new Date(birthDate) : null
        }
      })

      await ts.risks.create({
        data: {
          clientId: client.id,
          riskLevelId: riskLevel!.id
        }
      })

      // Registrar las alertas
      const newAlerts: NewAlerts[] = []

      // 1. PAGO_EFECTIVO_ALTO
      if (isHighCash) {
        const alertType = await ts.risks_alert_types.findUnique({ where: { type: 'PAGO_EFECTIVO_ALTO' } })

        if (alertType) {
          newAlerts.push({ clientId: client.id, riskAlertTypeId: alertType.id, message: 'El cliente tiene un pago de efectivo alto' })
        }
      }

      // 2. DATOS_INCOMPLETOS
      if (!email || !phone || !birthDate) {
        const alertType = await ts.risks_alert_types.findUnique({ where: { type: 'DATOS_INCOMPLETOS' } })

        if (alertType) {
          newAlerts.push({ clientId: client.id, riskAlertTypeId: alertType.id, message: 'El cliente tiene datos incompletos' })
        }
      }

      // 3. USO_DE_TERCEROS
      if (sourceOfFunds.toLowerCase().includes('terceros')) {
        const alertType = await ts.risks_alert_types.findUnique({ where: { type: 'USO_DE_TERCEROS' } })

        if (alertType) {
          newAlerts.push({ clientId: client.id, riskAlertTypeId: alertType.id, message: 'El cliente hace uso de terceros' })
        }
      }

      // Si hay alguna alerta, se insertara
      if (newAlerts.length > 0) {
        await ts.risk_alerts.createMany({
          data: newAlerts
        })
      }

      return {
        ...client,
        calculatedRisk: riskName,
        alertsTriggered: newAlerts.length
      }
    })
  }

  async findAll() {
    return await this.prisma.clients.findMany({
      include: {
        countries: true,
        risks: {
          orderBy: { evaluatedAt: 'desc' },
          take: 1,
          include: { risks_levels: true }
        },
        risk_alerts: {
          where: { isActive: true },
          include: { risks_alert_types: true }
        }
      }
    })
  }

  async findOne(id: number) {
    const client = await this.prisma.clients.findUnique({
      where: { id },
      include: {
        countries: true,
        risks: {
          orderBy: { evaluatedAt: 'desc' },
          include: { risks_levels: true }
        },
        risk_alerts: {
          include: { risks_alert_types: true }
        }
      }
    })

    if (!client) throw new BadRequestException('El cliente solicitado no se encuentra.')

    return client
  }
}
