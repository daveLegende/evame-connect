// src/presentation/stores/dashboard/useDashboardStore.ts
import { create } from 'zustand';
import { DashboardStats, KPI } from '@/domain/models/Others';
import { GetDashboardStatsUseCase } from '@/domain/usecases/dashboard/GetDashboardStatusUseCase';
import { GetDashboardKPIsUseCase } from '@/domain/usecases/dashboard/GertDashboardKPIsUseCase';
import { container } from '@/infrastructure/di/container';

interface DashboardState {
  stats: DashboardStats | null;
  kpis: KPI[];
  isLoading: boolean;
  isLoadingStats: boolean;
  isLoadingKPIs: boolean;
  error: string | null;
  lastUpdated: string | null;
  fetchStats: () => Promise<void>;
  fetchKPIs: () => Promise<void>;
  refreshDashboard: () => Promise<void>;
  clearError: () => void;
}

export const createDashboardStore = (
  getStatsUseCase: GetDashboardStatsUseCase = container.getDashboardStatsUseCase,
  getKPIsUseCase: GetDashboardKPIsUseCase = container.getDashboardKPIsUseCase
) =>
  create<DashboardState>((set, get) => ({
    stats: null,
    kpis: [],
    isLoading: false,
    isLoadingStats: false,
    isLoadingKPIs: false,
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
            minute: '2-digit',
          }),
        });
      } catch (e: any) {
        set({ error: e.message ?? 'Erreur lors du chargement des statistiques', isLoading: false });
      }
    },

    fetchKPIs: async () => {
      set({ isLoadingKPIs: true, error: null });
      try {
        const kpis = await getKPIsUseCase.execute();
        set({ kpis, isLoadingKPIs: false });
      } catch (e: any) {
        set({ error: e.message ?? 'Erreur lors du chargement des KPI', isLoadingKPIs: false });
      }
    },

    refreshDashboard: async () => {
      await Promise.all([get().fetchStats(), get().fetchKPIs()]);
    },

    clearError: () => set({ error: null }),
  }));

export const useDashboardStore = createDashboardStore();