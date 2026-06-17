import { create } from 'zustand';
import { InterventionRepositoryImpl } from '@/data/repositories/InterventionRepositoryImpl';
import { Intervention } from '@/domain/models/Intervention';

const interventionRepo = new InterventionRepositoryImpl();

interface InterventionState {
  interventions: Intervention[];
  filtered: Intervention[];
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  fetchInterventions: () => Promise<void>;
  search: (query: string) => void;
}

export const useInterventionStore = create<InterventionState>((set, get) => ({
  interventions: [],
  filtered: [],
  isLoading: false,
  error: null,
  searchQuery: '',

  fetchInterventions: async () => {
    set({ isLoading: true, error: null });
    try {
      const interventions = await interventionRepo.getAll();
      set({ interventions, filtered: interventions, isLoading: false });
    } catch (e: any) {
      set({ error: e.message, isLoading: false });
    }
  },

  search: (query) => {
    const { interventions } = get();
    const q = query.toLowerCase();
    const filtered = q
      ? interventions.filter((i) => i.motoImmatriculation?.toLowerCase().includes(q) || i.type.toLowerCase().includes(q) || i.technicienNom?.toLowerCase().includes(q))
      : interventions;
    set({ filtered, searchQuery: query });
  },
}));
