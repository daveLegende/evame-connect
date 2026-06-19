import { Client } from '../../models/Client';

export class SearchClientsUseCase {
  execute(clients: Client[], query: string): Client[] {
    const q = query.toLowerCase().trim();
    if (!q) return clients;
    return clients.filter(
      (c) => c.nom.toLowerCase().includes(q) || c.prenom.toLowerCase().includes(q)
    );
  }
}