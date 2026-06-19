import { Technicien } from '../models/Technicien';

export interface ITechnicienRepository {
  getAll(): Promise<Technicien[]>;
}
