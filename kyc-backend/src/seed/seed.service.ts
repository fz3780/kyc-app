import { Injectable } from '@nestjs/common'

import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class SeedService {
  constructor(private readonly prisma: PrismaService) { }

  async runSeed() {
    // Niveles de riesgo
    const levels = ['Bajo', 'Medio', 'Alto']

    for (const name of levels) {
      await this.prisma.risks_levels.upsert({
        where: { name },
        update: {},
        create: { name }
      })
    }

    // Tipos de alertas
    const alertTypes = ['PAGO_EFECTIVO_ALTO', 'DATOS_INCOMPLETOS', 'USO_DE_TERCEROS']

    for (const type of alertTypes) {
      await this.prisma.risks_alert_types.upsert({
        where: { type },
        update: {},
        create: { type }
      })
    }

    // Paises
    const countries = [
      { name: 'Panamá', isoCode: 'PAN', phoneCode: '+507' },
      { name: 'Costa Rica', isoCode: 'CRI', phoneCode: '+506' },
      { name: 'Colombia', isoCode: 'COL', phoneCode: '+57' },
      { name: 'México', isoCode: 'MEX', phoneCode: '+52' },
      { name: 'Argentina', isoCode: 'ARG', phoneCode: '+54' },
      { name: 'España', isoCode: 'ESP', phoneCode: '+34' },
    ]

    for (const country of countries) {
      await this.prisma.countries.upsert({
        where: { isoCode: country.isoCode },
        update: {},
        create: country
      })
    }

    // Usuarios
    const users = [
      { id: 'admin-001', name: 'Admin', email: 'admin@google.com', emailVerified: 1, role: 'admin' },
      { id: 'analista-001', name: 'Analista', email: 'analista@google.com', emailVerified: 1, role: 'analista' },
    ]

    for (const user of users) {
      await this.prisma.user.upsert({
        where: { email: user.email },
        update: {},
        create: user
      })
    }

    return {
      ok: true,
      message: 'Seed executed successfully'
    }
  }
}