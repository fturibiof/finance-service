import {
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  IsDateString,
} from 'class-validator';
import { InvestmentTypeEnum } from '../entities/investment.entity';

export class CreateInvestmentDto {
  @IsString()
  name: string;

  @IsString()
  ticker: string;

  @IsEnum(InvestmentTypeEnum)
  type: InvestmentTypeEnum;

  @IsNumber()
  amount: number;

  @IsNumber()
  purchasePrice: number;

  @IsNumber()
  @IsOptional()
  currentPrice?: number;

  @IsDateString()
  purchaseDate: string;
}
