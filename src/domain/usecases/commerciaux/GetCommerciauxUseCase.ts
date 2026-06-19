import { ICommerciauxRepository } from '../../repositories/ICommerciauxRepository';
import { Commercial } from '../../models/Commercial';

export class GetCommerciauxsUseCase {
  constructor(private CommerciauxRepository: ICommerciauxRepository) {}

  async execute(): Promise<Commercial[]> {
    return this.CommerciauxRepository.getAll();
  }
}
