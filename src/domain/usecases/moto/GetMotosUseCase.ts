import { IMotoRepository } from '../../repositories/IMotoRepository';
import { Moto } from '../../models/Moto';

export class GetMotosUseCase {
  constructor(private motoRepository: IMotoRepository) {}

  async execute(): Promise<Moto[]> {
    return this.motoRepository.getAll();
  }
}
