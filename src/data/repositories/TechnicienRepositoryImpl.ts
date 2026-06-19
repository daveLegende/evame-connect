import { Technicien } from "@/domain/models/Technicien";
import { MOCK_TECHNICIENS } from "../datasources/mock/technicienMock";
import { ITechnicienRepository } from "@/domain/repositories/ITechnicienRepos9itory";

export class TechnicienRepositoryImpl implements ITechnicienRepository {
  async getAll(): Promise<Technicien[]> {
    await new Promise((r) => setTimeout(r, 500));
    return MOCK_TECHNICIENS;
  }
}
