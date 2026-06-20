// src/presentation/stores/interventionStore.ts
import { create } from 'zustand';
import { container } from '@/infrastructure/di/container';
export const createInterventionStore = (getInterventionsUseCase = container.getInterventionsUseCase, getTechnicienInterventionsUseCase = container.getTechnicienInterventionsUseCase, searchInterventionsUseCase = container.searchInterventionsUseCase, createInterventionUseCase = container.createInterventionUseCase) => create((set, get) => ({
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
        }
        catch (e) {
            set({ error: e.message ?? 'Erreur de chargement', isLoading: false });
        }
    },
    fetchTechnicienInterventions: async (id) => {
        set({ isLoading: true, error: null });
        try {
            const interventions = await getTechnicienInterventionsUseCase.execute(id);
            set({ interventions, filtered: interventions, isLoading: false });
        }
        catch (e) {
            set({ error: e.message ?? 'Erreur de chargement', isLoading: false });
        }
    },
    createIntervention: async (interventionData) => {
        set({ isLoading: true, error: null });
        try {
            const created = await createInterventionUseCase.execute(interventionData);
            set(state => ({
                interventions: [...state.interventions, created],
                filtered: state.searchQuery
                    ? searchInterventionsUseCase.execute([...state.interventions, created], state.searchQuery)
                    : [...state.interventions, created],
                isLoading: false,
            }));
            return created;
        }
        catch (e) {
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
