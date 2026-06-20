import { MOCK_INTERVENTIONS } from '../datasources/mock/interventionsMock';
export class InterventionRepositoryImpl {
    async getAll() {
        await new Promise((r) => setTimeout(r, 500));
        return MOCK_INTERVENTIONS;
    }
    async getTechnicienInterventions(id) {
        await new Promise((r) => setTimeout(r, 500));
        return MOCK_INTERVENTIONS.filter((i) => i.technicien?.id === id);
    }
    async getById(id) {
        const moto = MOCK_INTERVENTIONS.find((m) => m.id === id);
        if (!moto)
            throw new Error('Moto introuvable');
        return moto;
    }
    async search(query) {
        const q = query.toLowerCase();
        return MOCK_INTERVENTIONS.filter((m) => m.motoImmatriculation?.toLowerCase().includes(q) || m.type.toLowerCase().includes(q) || m.technicien?.nom.toLowerCase().includes(q));
    }
    async create(intervention) {
        await new Promise((r) => setTimeout(r, 500));
        MOCK_INTERVENTIONS.push(intervention);
        return intervention;
    }
}
