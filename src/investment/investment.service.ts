import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Investment } from './entities/investment.entity';
import { CreateInvestmentDto } from './dto/create-investment.dto';
import { UpdateInvestmentDto } from './dto/update-investment.dto';

@Injectable()
export class InvestmentService {
  constructor(
    @InjectRepository(Investment)
    private investmentRepo: Repository<Investment>,
    private readonly logger: Logger,
  ) {}
  SERVICE: string = InvestmentService.name;

  findAll(): Promise<Investment[]> {
    this.logger.log('Getting all investments', this.SERVICE);
    return this.investmentRepo.find();
  }

  async findOne(id: number) {
    const investment = await this.investmentRepo.findOne({
      where: { id },
    });

    if (!investment) {
      this.logger.error(
        `Could not find investment ${id}`,
        undefined,
        this.SERVICE,
      );
      throw new NotFoundException(`Investment with ID ${id} not found`);
    }
    return investment;
  }

  async create(createInvestmentDto: CreateInvestmentDto) {
    const created = await this.investmentRepo.save(createInvestmentDto);
    if (created) {
      this.logger.log(
        `Investment created successfully - ${created.id}`,
        this.SERVICE,
      );
    }
    return created;
  }

  async update(id: number, updateInvestmentDto: UpdateInvestmentDto) {
    this.logger.log(`Updating investment ${id}`, this.SERVICE);
    const result = await this.investmentRepo.update(
      { id },
      updateInvestmentDto,
    );
    if (result.affected === 0) {
      this.logger.error(
        `Could not update investment ${id}`,
        undefined,
        this.SERVICE,
      );
      throw new NotFoundException(`Investment with ID ${id} not found`);
    }
    return result;
  }

  async remove(id: number) {
    this.logger.log(`Removing investment ${id}`, this.SERVICE);
    const result = await this.investmentRepo.delete({ id });
    if (result.affected === 0) {
      this.logger.error(
        `Could not remove investment ${id}`,
        undefined,
        this.SERVICE,
      );
      throw new NotFoundException(`Investment with ID ${id} not found`);
    }
    return result;
  }
}
