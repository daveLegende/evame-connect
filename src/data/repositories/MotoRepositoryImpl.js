import { MOCK_MOTOS } from '../datasources/mock/motosMock';
export class MotoRepositoryImpl {
    async getAll() {
        await new Promise((r) => setTimeout(r, 500));
        return MOCK_MOTOS;
    }
    async getById(id) {
        const moto = MOCK_MOTOS.find((m) => m.id === id);
        if (!moto)
            throw new Error('Moto introuvable');
        return moto;
    }
    async search(query) {
        const q = query.toLowerCase();
        return MOCK_MOTOS.filter((m) => m.modele.toLowerCase().includes(q) || m.couleur.toLowerCase().includes(q));
    }
}
