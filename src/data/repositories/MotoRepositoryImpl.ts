import { IMotoRepository } from '@/domain/repositories/IMotoRepository';
import { Moto } from '@/domain/models/Moto';
import { MOCK_MOTOS } from '../datasources/mock/motosMock';

export class MotoRepositoryImpl implements IMotoRepository {
  async getAll(): Promise<Moto[]> {
    await new Promise((r) => setTimeout(r, 500));
    return MOCK_MOTOS;
  }

  async getById(id: string): Promise<Moto> {
    const moto = MOCK_MOTOS.find((m) => m.id === id);
    if (!moto) throw new Error('Moto introuvable');
    return moto;
  }

  async search(query: string): Promise<Moto[]> {
    const q = query.toLowerCase();
    return MOCK_MOTOS.filter(
      (m) => m.modele.toLowerCase().includes(q) || m.couleur.toLowerCase().includes(q)
    );
  }
}
