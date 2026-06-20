import { MOCK_TECHNICIENS } from "../datasources/mock/technicienMock";
export class TechnicienRepositoryImpl {
    async getAll() {
        await new Promise((r) => setTimeout(r, 500));
        return MOCK_TECHNICIENS;
    }
}
