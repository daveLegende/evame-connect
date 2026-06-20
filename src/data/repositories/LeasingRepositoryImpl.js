import { MOCK_LEASING } from '../datasources/mock/leasingMock';
const store = [...MOCK_LEASING];
export class LeasingRepositoryImpl {
    async getAll() {
        await new Promise((r) => setTimeout(r, 500));
        return store;
    }
    async getCommercialContrats(id) {
        await new Promise((r) => setTimeout(r, 500));
        return store.filter((c) => c.commercial?.id === id);
    }
    async getById(id) {
        const c = store.find((l) => l.id === id);
        if (!c)
            throw new Error('Contrat introuvable');
        return c;
    }
    async create(contrat) {
        const newContrat = { ...contrat, id: `l${Date.now()}` };
        store.push(newContrat);
        return newContrat;
    }
}
