// src/presentation/stores/interventionStore.ts
import { create } from 'zustand';
import { Intervention } from '@/domain/models/Intervention';
import { container } from '@/infrastructure/di/container';
import { GetInterventionsUseCase } from '@/domain/usecases/sav/GetInterventionsUseCase';
import { GetTechnicienInterventionsUseCase } from '@/domain/usecases/sav/GetTechnicienIntervention';
import { SearchInterventionsUseCase } from '@/domain/usecases/sav/SearchInterventionsUseCase';
import { CreateInterventionUseCase } from '@/domain/usecases/sav/CreateInterventionUseCase';

interface InterventionState {
  interventions: Intervention[];
  filtered: Intervention[];
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  fetchInterventions: () => Promise<void>;
  fetchTechnicienInterventions: (id: string) => Promise<void>;
  search: (query: string) => void;
  createIntervention: (interventionData: Partial<Intervention>) => Promise<Intervention>;
}

export const createInterventionStore = (
  getInterventionsUseCase: GetInterventionsUseCase = container.getInterventionsUseCase,
  getTechnicienInterventionsUseCase: GetTechnicienInterventionsUseCase = container.getTechnicienInterventionsUseCase,
  searchInterventionsUseCase: SearchInterventionsUseCase = container.searchInterventionsUseCase,
  createInterventionUseCase: CreateInterventionUseCase = container.createInterventionUseCase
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

    createIntervention: async (interventionData: Partial<Intervention>) => {
      set({ isLoading: true, error: null });
      try {
        const created = await createInterventionUseCase.execute(interventionData as Intervention);
        set(state => ({
          interventions: [...state.interventions, created],
          filtered: state.searchQuery
            ? searchInterventionsUseCase.execute([...state.interventions, created], state.searchQuery)
            : [...state.interventions, created],
          isLoading: false,
        }));
        return created;
      } catch (e: any) {
        set({ error: e.message ?? 'Erreur de création', isLoading: false });
        throw e;
      }
    },

    search: (query) => {
      const filtered = searchInterventionsUseCase.execute(get().interventions, query);
      set({ filtered, searchQuery: query });
    },
  }));

export const useInterventionStore = createInterventionStore();