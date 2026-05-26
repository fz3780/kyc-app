import { Module } from '@nestjs/common'

import { PrismaModule } from './prisma/prisma.module'
import { SeedModule } from './seed/seed.module';
import { ClientsModule } from './clients/clients.module';
import { CountriesModule } from './countries/countries.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [PrismaModule, SeedModule, ClientsModule, CountriesModule, UsersModule]
})
export class AppModule { }