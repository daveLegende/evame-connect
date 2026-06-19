// src/presentation/stores/leasingStore.ts
import { create } from 'zustand';
import { LeasingContrat } from '@/domain/models/LeasingContrat';
import { GetCommercialContratsUseCase } from '@/domain/usecases/leasing/GetCommercialContratsUseCase';
import { CreateContratUseCase } from '@/domain/usecases/leasing/CreateContratUseCase';
import { container } from '@/infrastructure/di/container';
import { GetLeasingContratsUseCase } from '@/domain/usecases/leasing/GetLeasingContratsUseCase';
import { GetLeasingStatsUseCase } from '@/domain/usecases/leasing/GetLeasingStatsUseCase';

interface LeasingState {
  contrats: LeasingContrat[];
  isLoading: boolean;
  error: string | null;
  fetchContrats: () => Promise<void>;
  fetchCommercialContrats: (commercialId: string) => Promise<void>;
  createContrat: (contrat: Omit<LeasingContrat, 'id'>) => Promise<void>;
  getStats: () => { actifs: number; enRetard: number; totalEncaisse: number };
}

export const createLeasingStore = (
  getContratsUseCase: GetLeasingContratsUseCase = container.getContratsUseCase,
  getCommercialContratsUseCase: GetCommercialContratsUseCase = container.getCommercialContratsUseCase,
  createContratUseCase: CreateContratUseCase = container.createContratUseCase,
  getLeasingStatsUseCase: GetLeasingStatsUseCase = container.getLeasingStatsUseCase
) =>
  create<LeasingState>((set, get) => ({
    contrats: [],
    isLoading: false,
    error: null,

    fetchContrats: async () => {
      set({ isLoading: true, error: null });
      try {
        const contrats = await getContratsUseCase.execute();
        set({ contrats, isLoading: false });
      } catch (e: any) {
        set({ error: e.message ?? 'Erreur de chargement', isLoading: false });
      }
    },

    fetchCommercialContrats: async (commercialId) => {
      set({ isLoading: true, error: null });
      try {
        const contrats = await getCommercialContratsUseCase.execute(commercialId);
        set({ contrats, isLoading: false });
      } catch (e: any) {
        set({ error: e.message ?? 'Erreur de chargement', isLoading: false });
      }
    },

    createContrat: async (contrat) => {
      const created = await createContratUseCase.execute(contrat);
      set((s) => ({ contrats: [...s.contrats, created] }));
    },

    getStats: () => getLeasingStatsUseCase.execute(get().contrats),
  }));

export const useLeasingStore = createLeasingStore();