
import { IClientRepository } from '@/domain/repositories/IClienRepository';
import { Client } from '../../models/Client';

export class GetCommercialClientsUseCase {
  constructor(private clientRepository: IClientRepository) {}
  execute(commercialId: string): Promise<Client[]> {
    return this.clientRepository.getCommercialClient(commercialId);
  }
}