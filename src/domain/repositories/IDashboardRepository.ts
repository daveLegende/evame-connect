// src/domain/repositories/IDashboardRepository.ts
import { DashboardStats, KPI } from '../models/Others';

export interface IDashboardRepository {
  getStats(): Promise<DashboardStats>;
  getKPIs(): Promise<KPI[]>;
}