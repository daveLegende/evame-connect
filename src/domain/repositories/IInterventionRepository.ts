import { Intervention } from "../models/Intervention";


export interface IInterventionRepository {
  getAll(): Promise<Intervention[]>;
  getById(id: string): Promise<Intervention>;
  search(query: string): Promise<Intervention[]>;
}
