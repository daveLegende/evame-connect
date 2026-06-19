// src/domain/usecases/intervention/GetTechnicienInterventionsUseCase.ts
import { IInterventionRepository } from '../../repositories/IInterventionRepository';
import { Intervention } from '../../models/Intervention';

export class GetTechnicienInterventionsUseCase {
  constructor(private interventionRepository: IInterventionRepository) {}
  execute(technicienId: string): Promise<Intervention[]> {
    return this.interventionRepository.getTechnicienInterventions(technicienId);
  }
}