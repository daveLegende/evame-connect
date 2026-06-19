// src/domain/usecases/intervention/GetInterventionsUseCase.ts
import { IInterventionRepository } from '../../repositories/IInterventionRepository';
import { Intervention } from '../../models/Intervention';

export class GetInterventionsUseCase {
  constructor(private interventionRepository: IInterventionRepository) {}
  execute(): Promise<Intervention[]> {
    return this.interventionRepository.getAll();
  }
}