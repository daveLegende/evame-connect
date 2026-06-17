// src/domain/usecases/dashboard/GetDashboardKPIsUseCase.ts
import { Client } from '@/domain/models/Client';
import { IClientRepository } from '@/domain/repositories/IClienRepository';

export class GetAllClientUseCase {
  constructor(private clientRepository: IClientRepository) {}

  async execute(): Promise<Client[]> {
    return this.clientRepository.getAll();
  }
}