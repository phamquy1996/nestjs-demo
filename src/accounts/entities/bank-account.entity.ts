import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('bank_accounts')
export class BankAccount {
  @PrimaryGeneratedColumn('increment', { type: 'bigint' })
  id: string;

  @Column({ name: 'account_number', length: 20, unique: true })
  accountNumber: string;

  @Column({ name: 'owner_name', length: 100 })
  ownerName: string;

  @Column({ length: 100 })
  email: string;

  @Column('decimal', { precision: 15, scale: 2, default: 0.0 })
  balance: number;

  @Column({ length: 20, default: 'ACTIVE' })
  status: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
