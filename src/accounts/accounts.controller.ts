import { Controller, Get, Post, Body, Put, Param, Delete, HttpCode, HttpStatus } from '@nestjs/common';
import { AccountsService } from './accounts.service';
import { CreateAccountDto } from './dto/create-account.dto';
import { UpdateAccountDto } from './dto/update-account.dto';

@Controller('api/accounts')
export class AccountsController {
  constructor(private readonly accountsService: AccountsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateAccountDto) {
    const data = await this.accountsService.create(createDto);
    return {
      status: 'success',
      message: 'Tạo tài khoản ngân hàng thành công',
      data,
    };
  }

  @Get()
  async findAll() {
    const data = await this.accountsService.findAll();
    return {
      status: 'success',
      message: 'Lấy danh sách tài khoản thành công',
      total: data.length,
      data,
    };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const data = await this.accountsService.findOne(id);
    return {
      status: 'success',
      message: 'Lấy chi tiết tài khoản thành công',
      data,
    };
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() updateDto: UpdateAccountDto) {
    const data = await this.accountsService.update(id, updateDto);
    return {
      status: 'success',
      message: 'Cập nhật thông tin tài khoản thành công',
      data,
    };
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const res = await this.accountsService.remove(id);
    return {
      status: 'success',
      message: res.message,
    };
  }
}
