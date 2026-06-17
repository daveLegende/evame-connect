import { Vente } from '../models/Vente';

export interface IVenteRepository {
  getAll(): Promise<Vente[]>;
  getById(id: string): Promise<Vente>;
  search(query: string): Promise<Vente[]>;
}
