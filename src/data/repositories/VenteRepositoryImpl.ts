import { CreateVente, Vente } from "@/domain/models/Vente";
import { MOCK_VENTES } from "../datasources/mock/ventesMock";
import { IVenteRepository } from "@/domain/repositories/IVenteRepository";
import { CreateVenteDTO } from "../dtos/Vente.dto";


export class VenteRepositoryImpl implements IVenteRepository {
  async getAll(): Promise<Vente[]> {
    await new Promise((r) => setTimeout(r, 500));
    return MOCK_VENTES;
  }

  async getCommercialVentes(commercialId: string): Promise<Vente[]> {
    await new Promise((r) => setTimeout(r, 500));
    return MOCK_VENTES.filter((vente) => vente.commercial.id === commercialId);
  }

  async getById(id: string): Promise<Vente> {
    const vente = MOCK_VENTES.find((m) => m.id === id);
    if (!vente) throw new Error('Vente introuvable');
    return vente;
  }

  async search(query: string): Promise<Vente[]> {
    const q = query.toLowerCase();
    return MOCK_VENTES.filter(
      (m) => m.clientNom?.toLowerCase().includes(q) || m.commercial.nom.toLowerCase().includes(q) || m.statut?.toLowerCase().includes(q)
    );
  }
}
