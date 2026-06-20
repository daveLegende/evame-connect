// src/presentation/stores/leasingStore.ts
import { create } from 'zustand';
import { container } from '@/infrastructure/di/container';
export const createLeasingStore = (getContratsUseCase = container.getContratsUseCase, getCommercialContratsUseCase = container.getCommercialContratsUseCase, createContratUseCase = container.createContratUseCase, getLeasingStatsUseCase = container.getLeasingStatsUseCase) => create((set, get) => ({
    contrats: [],
    isLoading: false,
    error: null,
    fetchContrats: async () => {
        set({ isLoading: true, error: null });
        try {
            const contrats = await getContratsUseCase.execute();
            set({ contrats, isLoading: false });
        }
        catch (e) {
            set({ error: e.message ?? 'Erreur de chargement', isLoading: false });
        }
    },
    fetchCommercialContrats: async (commercialId) => {
        set({ isLoading: true, error: null });
        try {
            const contrats = await getCommercialContratsUseCase.execute(commercialId);
            set({ contrats, isLoading: false });
        }
        catch (e) {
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
