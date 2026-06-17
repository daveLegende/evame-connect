// src/data/repositories/DashboardRepositoryImpl.ts
import { IDashboardRepository } from '@/domain/repositories/IDashboardRepository';
import { DashboardStats, KPI } from '@/domain/models/Others';
import { MOCK_DASHBOARD_STATS, MOCK_KPIS } from '../datasources/mock/othersMock';

export class DashboardRepositoryImpl implements IDashboardRepository {
  async getStats(): Promise<DashboardStats> {
    // Simuler un appel API
    await new Promise(resolve => setTimeout(resolve, 300));
    return MOCK_DASHBOARD_STATS;
  }

  async getKPIs(): Promise<KPI[]> {
    await new Promise(resolve => setTimeout(resolve, 200));
    return MOCK_KPIS as KPI[]; // TypeScript sait maintenant que c'est KPI[]
  }
}