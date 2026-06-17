// src/domain/usecases/dashboard/GetDashboardKPIsUseCase.ts
import { IDashboardRepository } from '@/domain/repositories/IDashboardRepository';

export class GetDashboardKPIsUseCase {
  constructor(private dashboardRepository: IDashboardRepository) {}

  async execute(): Promise<any[]> {
    return this.dashboardRepository.getKPIs();
  }
}