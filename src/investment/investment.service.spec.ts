import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Logger, NotFoundException } from '@nestjs/common';
import { InvestmentService } from './investment.service';
import { Repository } from 'typeorm';
import { Investment, InvestmentTypeEnum } from './entities/investment.entity';
import { CreateInvestmentDto } from './dto/create-investment.dto';
import { UpdateInvestmentDto } from './dto/update-investment.dto';

describe('InvestmentService', () => {
  let service: InvestmentService;
  let investmentRepo: Repository<Investment>;
  let logger: Logger;

  const mockInvestmentRepo = {
    find: jest.fn(),
    findOne: jest.fn(),
    save: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InvestmentService,
        {
          provide: getRepositoryToken(Investment),
          useValue: mockInvestmentRepo,
        },
        Logger,
      ],
    }).compile();

    service = module.get<InvestmentService>(InvestmentService);
    logger = module.get<Logger>(Logger);
    investmentRepo = module.get<Repository<Investment>>(
      getRepositoryToken(Investment),
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
    expect(logger).toBeDefined();
  });

  describe('findAll', () => {
    it('should return all investments', async () => {
      const mockInvestments = [{ id: 1, name: 'Stock' }];
      mockInvestmentRepo.find.mockResolvedValue(mockInvestments);

      const result = await service.findAll();

      expect(investmentRepo.find).toHaveBeenCalled();
      expect(result).toEqual(mockInvestments);
    });
  });

  describe('findOne', () => {
    it('should return an investment if found', async () => {
      const mockInvestment = { id: 1, name: 'Stock' };
      mockInvestmentRepo.findOne.mockResolvedValue(mockInvestment);

      const result = await service.findOne(1);

      expect(investmentRepo.findOne).toHaveBeenCalledWith({ where: { id: 1 } });
      expect(result).toEqual(mockInvestment);
    });

    it('should throw NotFoundException if investment is not found', async () => {
      mockInvestmentRepo.findOne.mockResolvedValue(null);

      await expect(service.findOne(1)).rejects.toThrow(NotFoundException);
    });
  });

  describe('create', () => {
    it('should create and return an investment', async () => {
      const createDto: CreateInvestmentDto = {
        name: 'Apple',
        ticker: 'AAPL',
        type: InvestmentTypeEnum.stock,
        amount: 10,
        purchasePrice: 150,
        purchaseDate: '2023-01-01',
      };
      const mockInvestment = { id: 1, ...createDto };
      mockInvestmentRepo.save.mockResolvedValue(mockInvestment);

      const result = await service.create(createDto);

      expect(investmentRepo.save).toHaveBeenCalledWith(createDto);
      expect(result).toEqual(mockInvestment);
    });
  });

  describe('update', () => {
    it('should update an investment and return the result', async () => {
      const updateDto: UpdateInvestmentDto = { amount: 15 };
      mockInvestmentRepo.update.mockResolvedValue({ affected: 1 });

      const result = await service.update(1, updateDto);

      expect(investmentRepo.update).toHaveBeenCalledWith({ id: 1 }, updateDto);
      expect(result).toEqual({ affected: 1 });
    });

    it('should throw NotFoundException if investment to update is not found', async () => {
      mockInvestmentRepo.update.mockResolvedValue({ affected: 0 });
      await expect(service.update(1, {})).rejects.toThrow(NotFoundException);
    });
  });

  describe('remove', () => {
    it('should remove an investment and return the result', async () => {
      mockInvestmentRepo.delete.mockResolvedValue({ affected: 1 });

      const result = await service.remove(1);

      expect(investmentRepo.delete).toHaveBeenCalledWith({ id: 1 });
      expect(result).toEqual({ affected: 1 });
    });

    it('should throw NotFoundException if investment to remove is not found', async () => {
      mockInvestmentRepo.delete.mockResolvedValue({ affected: 0 });
      await expect(service.remove(1)).rejects.toThrow(NotFoundException);
    });
  });
});
