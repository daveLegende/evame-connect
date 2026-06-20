import { MOCK_DASHBOARD_STATS, MOCK_KPIS } from '../datasources/mock/othersMock';
export class DashboardRepositoryImpl {
    async getStats() {
        // Simuler un appel API
        await new Promise(resolve => setTimeout(resolve, 300));
        return MOCK_DASHBOARD_STATS;
    }
    async getKPIs() {
        await new Promise(resolve => setTimeout(resolve, 200));
        return MOCK_KPIS; // TypeScript sait maintenant que c'est KPI[]
    }
}
