import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

export enum InvestmentTypeEnum {
  stock = 'stock',
  bond = 'bond',
  crypto = 'crypto',
  real_estate = 'real_estate',
  other = 'other',
}

@Entity()
export class Investment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  ticker: string;

  @Column('enum', { enum: InvestmentTypeEnum })
  type: InvestmentTypeEnum;

  @Column('float')
  amount: number;

  @Column('float')
  purchasePrice: number;

  @Column('float', { nullable: true })
  currentPrice?: number;

  @Column({ type: 'date' })
  purchaseDate: Date;
}
