// src/domain/usecases/leasing/CreateContratUseCase.ts
import { ILeasingRepository } from '../../repositories/ILeasingRepository';
import { LeasingContrat } from '../../models/LeasingContrat';

export class CreateContratUseCase {
  constructor(private leasingRepository: ILeasingRepository) {}
  execute(contrat: Omit<LeasingContrat, 'id'>): Promise<LeasingContrat> {
    return this.leasingRepository.create(contrat);
  }
}