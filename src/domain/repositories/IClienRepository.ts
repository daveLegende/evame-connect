import { Client } from '../models/Client';

export interface IClientRepository {
  getAll(): Promise<Client[]>;
  getCommercialClient(id: string): Promise<Client[]>;
  getById(id: string): Promise<Client>;
  search(query: string): Promise<Client[]>;
}
