import { IsEmail, IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from "class-validator"

export class CreateClientDto {
  
  @IsInt()
  @IsNotEmpty()
	countryId!: number
	
  @IsString()
  @IsNotEmpty()
	name!: string

  @IsString()
  @IsNotEmpty()
	dni!: string

  @IsString()
  @IsNotEmpty()
	economicActivity! : string
	
  @IsString()
  @IsNotEmpty()
  sourceOfFunds!: string

  @IsNumber()
  @IsNotEmpty()
  @Min(0)
	estimatedMonthlyAmount!: number 
	
  @IsEmail()
  @IsOptional()
	email?: string

  @IsString()
  @IsOptional()
	phone?: string

  @IsString()
  @IsOptional()
	birthDate?: string // lo recibire como (YYYY-MM-DD) y despues lo transformaré a Data
}