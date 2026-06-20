import { IClientRepository } from "@/domain/repositories/IClienRepository";
import { MOCK_CLIENTS } from "../datasources/mock/clientsMock";
import { Client } from "@/domain/models/Client";


export class ClientRepositoryImpl implements IClientRepository {
  async getAll(): Promise<Client[]> {
    await new Promise((r) => setTimeout(r, 500));
    return MOCK_CLIENTS;
  }

  async getCommercialClient(id: string): Promise<Client[]> {
    await new Promise((r) => setTimeout(r, 500));
    return MOCK_CLIENTS.filter((c) => c.commercial?.id === id);
  }

  async getById(id: string): Promise<Client> {
    const client = MOCK_CLIENTS.find((c) => c.id === id);
    if (!client) throw new Error('Client introuvable');
    return client;
  }

  async search(query: string): Promise<Client[]> {
    const q = query.toLowerCase();
    return MOCK_CLIENTS.filter(
      (c) => c.nom.toLowerCase().includes(q) || c.prenom.toLowerCase().includes(q)
    );
  }

  async create(client: Client): Promise<Client> {
    await new Promise((r) => setTimeout(r, 500));
    MOCK_CLIENTS.push(client);
    return client;
  }
}
