import { MOCK_COMMERCIAUX } from "../datasources/mock/commerciauxMock";
export class CommerciauxRepositoryImpl {
    async getAll() {
        await new Promise((r) => setTimeout(r, 500));
        return MOCK_COMMERCIAUX;
    }
}
