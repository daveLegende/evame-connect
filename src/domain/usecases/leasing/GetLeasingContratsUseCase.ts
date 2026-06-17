import { ILeasingRepository } from '../../repositories/ILeasingRepository';
import { LeasingContrat } from '../../models/LeasingContrat';

export class GetLeasingContratsUseCase {
  constructor(private leasingRepository: ILeasingRepository) {}

  async execute(): Promise<LeasingContrat[]> {
    return this.leasingRepository.getAll();
  }
}
