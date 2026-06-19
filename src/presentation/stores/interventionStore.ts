// src/presentation/stores/interventionStore.ts
import { create } from 'zustand';
import { Intervention } from '@/domain/models/Intervention';
import { container } from '@/infrastructure/di/container';
import { GetInterventionsUseCase } from '@/domain/usecases/sav/GetInterventionsUseCase';
import { GetTechnicienInterventionsUseCase } from '@/domain/usecases/sav/GetTechnicienIntervention';
import { SearchInterventionsUseCase } from '@/domain/usecases/sav/SearchInterventionsUseCase';

interface InterventionState {
  interventions: Intervention[];
  filtered: Intervention[];
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  fetchInterventions: () => Promise<void>;
  fetchTechnicienInterventions: (id: string) => Promise<void>;
  search: (query: string) => void;
}

export const createInterventionStore = (
  getInterventionsUseCase: GetInterventionsUseCase = container.getInterventionsUseCase,
  getTechnicienInterventionsUseCase: GetTechnicienInterventionsUseCase = container.getTechnicienInterventionsUseCase,
  searchInterventionsUseCase: SearchInterventionsUseCase = container.searchInterventionsUseCase
) =>
  create<InterventionState>((set, get) => ({
    interventions: [],
    filtered: [],
    isLoading: false,
    error: null,
    searchQuery: '',

    fetchInterventions: async () => {
      set({ isLoading: true, error: null });
      try {
        const interventions = await getInterventionsUseCase.execute();
        set({ interventions, filtered: interventions, isLoading: false });
      } catch (e: any) {
        set({ error: e.message ?? 'Erreur de chargement', isLoading: false });
      }
    },

    fetchTechnicienInterventions: async (id) => {
      set({ isLoading: true, error: null });
      try {
        const interventions = await getTechnicienInterventionsUseCase.execute(id);
        set({ interventions, filtered: interventions, isLoading: false });
      } catch (e: any) {
        set({ error: e.message ?? 'Erreur de chargement', isLoading: false });
      }
    },

    search: (query) => {
      const filtered = searchInterventionsUseCase.execute(get().interventions, query);
      set({ filtered, searchQuery: query });
    },
  }));

export const useInterventionStore = createInterventionStore();