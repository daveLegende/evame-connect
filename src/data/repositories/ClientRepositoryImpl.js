import { MOCK_CLIENTS } from "../datasources/mock/clientsMock";
export class ClientRepositoryImpl {
    async getAll() {
        await new Promise((r) => setTimeout(r, 500));
        return MOCK_CLIENTS;
    }
    async getCommercialClient(id) {
        await new Promise((r) => setTimeout(r, 500));
        return MOCK_CLIENTS.filter((c) => c.commercial?.id === id);
    }
    async getById(id) {
        const client = MOCK_CLIENTS.find((c) => c.id === id);
        if (!client)
            throw new Error('Client introuvable');
        return client;
    }
    async search(query) {
        const q = query.toLowerCase();
        return MOCK_CLIENTS.filter((c) => c.nom.toLowerCase().includes(q) || c.prenom.toLowerCase().includes(q));
    }
    async create(client) {
        await new Promise((r) => setTimeout(r, 500));
        MOCK_CLIENTS.push(client);
        return client;
    }
}
