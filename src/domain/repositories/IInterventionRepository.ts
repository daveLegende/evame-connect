import { Intervention } from "../models/Intervention";


export interface IInterventionRepository {
  getAll(): Promise<Intervention[]>;
  getTechnicienInterventions(id: string): Promise<Intervention[]>;
  getById(id: string): Promise<Intervention>;
  search(query: string): Promise<Intervention[]>;
  create(interventionData: Partial<Intervention>): Promise<Intervention>;
}
