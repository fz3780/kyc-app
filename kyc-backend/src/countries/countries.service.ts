import { Injectable } from '@nestjs/common'

import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class CountriesService {
  constructor(private readonly prisma: PrismaService){}

  async findAll() {
    return await this.prisma.countries.findMany({
      orderBy: { name: 'asc' }
    })
  }
}