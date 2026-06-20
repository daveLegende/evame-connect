export class SearchClientsUseCase {
    execute(clients, query) {
        const q = query.toLowerCase().trim();
        if (!q)
            return clients;
        return clients.filter((c) => c.nom.toLowerCase().includes(q) || c.prenom.toLowerCase().includes(q));
    }
}
