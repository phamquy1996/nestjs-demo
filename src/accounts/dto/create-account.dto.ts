import { IsNotEmpty, IsEmail, IsOptional, IsNumber } from 'class-validator';

export class CreateAccountDto {
  @IsNotEmpty({ message: 'Số tài khoản không được để trống' })
  accountNumber: string;

  @IsNotEmpty({ message: 'Tên chủ tài khoản không được để trống' })
  ownerName: string;

  @IsEmail({}, { message: 'Email không đúng định dạng' })
  email: string;

  @IsOptional()
  @IsNumber({}, { message: 'Số dư phải là một số' })
  initialBalance?: number;
}
