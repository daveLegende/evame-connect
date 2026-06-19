import { CreateVente, Vente } from '../models/Vente';

export interface IVenteRepository {
  getAll(): Promise<Vente[]>;
  getCommercialVentes(commercialId: string): Promise<Vente[]>;
  getById(id: string): Promise<Vente>;
  search(query: string): Promise<Vente[]>;
  // createdVente(vente: CreateVente): Promise<Vente[]>;
}
