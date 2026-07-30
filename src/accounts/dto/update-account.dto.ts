import { IsOptional, IsEmail, IsNumber, IsString } from 'class-validator';

export class UpdateAccountDto {
  @IsOptional()
  @IsString()
  ownerName?: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsNumber()
  balance?: number;

  @IsOptional()
  @IsString()
  status?: string;
}
