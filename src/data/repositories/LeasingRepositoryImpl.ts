import { ILeasingRepository } from '@/domain/repositories/ILeasingRepository';
import { LeasingContrat } from '@/domain/models/LeasingContrat';
import { MOCK_LEASING } from '../datasources/mock/leasingMock';

const store: LeasingContrat[] = [...MOCK_LEASING];

export class LeasingRepositoryImpl implements ILeasingRepository {
  async getAll(): Promise<LeasingContrat[]> {
    await new Promise((r) => setTimeout(r, 500));
    return store;
  }

  async getCommercialContrats(id: string): Promise<LeasingContrat[]> {
    await new Promise((r) => setTimeout(r, 500));
    return store.filter((c) => c.commercial?.id === id);
  }

  async getById(id: string): Promise<LeasingContrat> {
    const c = store.find((l) => l.id === id);
    if (!c) throw new Error('Contrat introuvable');
    return c;
  }

  async create(contrat: Omit<LeasingContrat, 'id'>): Promise<LeasingContrat> {
    const newContrat = { ...contrat, id: `l${Date.now()}` };
    store.push(newContrat);
    return newContrat;
  }
}
