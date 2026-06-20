import { MOCK_VENTES } from "../datasources/mock/ventesMock";
export class VenteRepositoryImpl {
    async getAll() {
        await new Promise((r) => setTimeout(r, 500));
        return MOCK_VENTES;
    }
    async getCommercialVentes(commercialId) {
        await new Promise((r) => setTimeout(r, 500));
        return MOCK_VENTES.filter((vente) => vente.commercial.id === commercialId);
    }
    async getById(id) {
        const vente = MOCK_VENTES.find((m) => m.id === id);
        if (!vente)
            throw new Error('Vente introuvable');
        return vente;
    }
    async search(query) {
        const q = query.toLowerCase();
        return MOCK_VENTES.filter((m) => m.clientNom?.toLowerCase().includes(q) || m.commercial.nom.toLowerCase().includes(q) || m.statut?.toLowerCase().includes(q));
    }
}
