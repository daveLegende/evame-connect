import { Commercial } from "@/domain/models/Commercial";
import { ICommerciauxRepository } from "@/domain/repositories/ICommerciauxRepository";
import { MOCK_COMMERCIAUX } from "../datasources/mock/commerciauxMock";

export class CommerciauxRepositoryImpl implements ICommerciauxRepository {
  async getAll(): Promise<Commercial[]> {
    await new Promise((r) => setTimeout(r, 500));
    return MOCK_COMMERCIAUX;
  }
}
