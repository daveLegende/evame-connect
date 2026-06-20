import { MOCK_INTERVENTIONS } from '../datasources/mock/interventionsMock';
import { Intervention } from '@/domain/models/Intervention';
import { IInterventionRepository } from '@/domain/repositories/IInterventionRepository';

export class InterventionRepositoryImpl implements IInterventionRepository {
  async getAll(): Promise<Intervention[]> {
    await new Promise((r) => setTimeout(r, 500));
    return MOCK_INTERVENTIONS;
  }

  async getTechnicienInterventions(id: string): Promise<Intervention[]> {
    await new Promise((r) => setTimeout(r, 500));
    return MOCK_INTERVENTIONS.filter((i) => i.technicien?.id === id);
  }

  async getById(id: string): Promise<Intervention> {
    const moto = MOCK_INTERVENTIONS.find((m) => m.id === id);
    if (!moto) throw new Error('Moto introuvable');
    return moto;
  }

  async search(query: string): Promise<Intervention[]> {
    const q = query.toLowerCase();
    return MOCK_INTERVENTIONS.filter(
      (m) => m.motoImmatriculation?.toLowerCase().includes(q) || m.type.toLowerCase().includes(q) || m.technicien?.nom.toLowerCase().includes(q)
    );
  }
  
  async create(intervention: Intervention): Promise<Intervention> {
    await new Promise((r) => setTimeout(r, 500));
    MOCK_INTERVENTIONS.push(intervention);
    return intervention;
  }
}
