import { Moto } from '../models/Moto';

export interface IMotoRepository {
  getAll(): Promise<Moto[]>;
  getById(id: string): Promise<Moto>;
  search(query: string): Promise<Moto[]>;
}
