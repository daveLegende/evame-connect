// src/domain/usecases/moto/SearchMotosUseCase.ts
import { IMotoRepository } from '../../repositories/IMotoRepository';
import { Moto } from '../../models/Moto';

export class SearchMotosUseCase {
  constructor(private motoRepository: IMotoRepository) {}

  async execute(query: string): Promise<Moto[]> {
    if (!query.trim()) return this.motoRepository.getAll();
    return this.motoRepository.search(query);
  }
}