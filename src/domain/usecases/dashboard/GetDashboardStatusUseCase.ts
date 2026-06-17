// src/domain/usecases/dashboard/GetDashboardStatsUseCase.ts
import { IDashboardRepository } from '@/domain/repositories/IDashboardRepository';
import { DashboardStats } from '@/domain/models/Others';

export class GetDashboardStatsUseCase {
  constructor(private dashboardRepository: IDashboardRepository) {}

  async execute(): Promise<DashboardStats> {
    return this.dashboardRepository.getStats();
  }
}