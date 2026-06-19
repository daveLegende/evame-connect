import { LeasingContrat } from '../models/LeasingContrat';

export interface ILeasingRepository {
  getAll(): Promise<LeasingContrat[]>;
  getCommercialContrats(id: string): Promise<LeasingContrat[]>;
  getById(id: string): Promise<LeasingContrat>;
  create(contrat: Omit<LeasingContrat, 'id'>): Promise<LeasingContrat>;
}
