// src/presentation/stores/dashboard/useDashboardStore.ts
import { DashboardRepositoryImpl } from '@/data/repositories/DashRepositoryImpl';
import { DashboardStats, KPI } from '@/domain/models/Others';
import { GetDashboardKPIsUseCase } from '@/domain/usecases/dashboard/GertDashboardKPIsUseCase';
import { GetDashboardStatsUseCase } from '@/domain/usecases/dashboard/GetDashboardStatusUseCase';
import { create } from 'zustand';

const dashboardRepo = new DashboardRepositoryImpl();
const getStatsUseCase = new GetDashboardStatsUseCase(dashboardRepo);
const getKPIsUseCase = new GetDashboardKPIsUseCase(dashboardRepo);

interface DashboardState {
  stats: DashboardStats | null;
  kpis: KPI[];
  isLoading: boolean;
  error: string | null;
  lastUpdated: string | null;
  
  // Actions
  fetchStats: () => Promise<void>;
  fetchKPIs: () => Promise<void>;
  refreshDashboard: () => Promise<void>;
  clearError: () => void;
}

export const useDashboardStore = create<DashboardState>((set, get) => ({
  stats: null,
  kpis: [],
  isLoading: false,
  error: null,
  lastUpdated: null,

  fetchStats: async () => {
    set({ isLoading: true, error: null });
    try {
      const stats = await getStatsUseCase.execute();
      set({ 
        stats, 
        isLoading: false, 
        lastUpdated: new Date().toLocaleString('fr-FR', { 
          day: '2-digit', 
          month: 'long', 
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })
      });
    } catch (error: any) {
      set({ error: error.message || 'Erreur lors du chargement des statistiques', isLoading: false });
    }
  },

  fetchKPIs: async () => {
    set({ isLoading: true, error: null });
    try {
      const kpis = await getKPIsUseCase.execute();
      set({ kpis, isLoading: false });
    } catch (error: any) {
      set({ error: error.message || 'Erreur lors du chargement des KPI', isLoading: false });
    }
  },

  refreshDashboard: async () => {
    await Promise.all([
      get().fetchStats(),
      get().fetchKPIs()
    ]);
  },

  clearError: () => {
    set({ error: null });
  }
}));