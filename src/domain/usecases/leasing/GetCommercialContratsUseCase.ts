// src/domain/usecases/leasing/GetCommercialContratsUseCase.ts
import { ILeasingRepository } from '../../repositories/ILeasingRepository';
import { LeasingContrat } from '../../models/LeasingContrat';

export class GetCommercialContratsUseCase {
  constructor(private leasingRepository: ILeasingRepository) {}
  execute(commercialId: string): Promise<LeasingContrat[]> {
    return this.leasingRepository.getCommercialContrats(commercialId);
  }
}