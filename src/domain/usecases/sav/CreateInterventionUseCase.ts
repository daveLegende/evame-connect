// src/domain/usecases/sav/CreateInterventionUseCase.ts
import { Intervention } from '@/domain/models/Intervention';
import { IInterventionRepository } from '@/domain/repositories/IInterventionRepository';

export class CreateInterventionUseCase {
  constructor(
    private readonly interventionRepo: IInterventionRepository,
  ) {}

  execute(interventionData: Partial<Intervention>): Promise<Intervention> {
    return this.interventionRepo.create(interventionData);
  }
}