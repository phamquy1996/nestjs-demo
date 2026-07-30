import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BankAccount } from './entities/bank-account.entity';
import { CreateAccountDto } from './dto/create-account.dto';
import { UpdateAccountDto } from './dto/update-account.dto';

@Injectable()
export class AccountsService {
  constructor(
    @InjectRepository(BankAccount)
    private readonly accountRepository: Repository<BankAccount>,
  ) {}

  async create(createDto: CreateAccountDto) {
    const existing = await this.accountRepository.findOneBy({ accountNumber: createDto.accountNumber });
    if (existing) {
      throw new BadRequestException('Số tài khoản đã tồn tại trên hệ thống');
    }

    const account = this.accountRepository.create({
      accountNumber: createDto.accountNumber,
      ownerName: createDto.ownerName,
      email: createDto.email,
      balance: createDto.initialBalance || 0,
      status: 'ACTIVE',
    });

    return await this.accountRepository.save(account);
  }

  async findAll() {
    return await this.accountRepository.find({
      order: { id: 'DESC' },
    });
  }

  async findOne(id: string) {
    const account = await this.accountRepository.findOneBy({ id });
    if (!account) {
      throw new NotFoundException(`Không tìm thấy tài khoản ngân hàng ID = ${id}`);
    }
    return account;
  }

  async update(id: string, updateDto: UpdateAccountDto) {
    const account = await this.findOne(id);

    if (updateDto.ownerName) account.ownerName = updateDto.ownerName;
    if (updateDto.email) account.email = updateDto.email;
    if (updateDto.balance !== undefined) account.balance = updateDto.balance;
    if (updateDto.status) account.status = updateDto.status;

    return await this.accountRepository.save(account);
  }

  async remove(id: string) {
    const account = await this.findOne(id);
    await this.accountRepository.remove(account);
    return { message: `Đã xóa tài khoản ID = ${id} thành công` };
  }
}
