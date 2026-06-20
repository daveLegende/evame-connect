// src/presentation/stores/venteStore.ts
import { create } from 'zustand';
import { container } from '@/infrastructure/di/container';
export const createVenteStore = (getVentesUseCase = container.getVentesUseCase, getCommercialVentesUseCase = container.getCommercialVentesUseCase, searchVentesUseCase = container.searchVentesUseCase, filterVentesByRoleUseCase = container.filterVentesByRoleUseCase) => create((set, get) => ({
    ventes: [],
    filtered: [],
    isLoading: false,
    error: null,
    searchQuery: '',
    fetchVentes: async () => {
        set({ isLoading: true, error: null });
        try {
            const ventes = await getVentesUseCase.execute();
            set({ ventes, filtered: ventes, isLoading: false });
        }
        catch (e) {
            set({ error: 'Erreur lors du chargement des ventes', isLoading: false });
        }
    },
    fetchCommercialVentes: async (commercialId) => {
        set({ isLoading: true, error: null });
        try {
            const ventes = await getCommercialVentesUseCase.execute(commercialId);
            set({ ventes, filtered: ventes, isLoading: false });
        }
        catch (e) {
            set({ error: 'Erreur lors du chargement des ventes du commercial', isLoading: false });
        }
    },
    search: (query) => {
        const filtered = searchVentesUseCase.execute(get().ventes, query);
        set({ filtered, searchQuery: query.trim().toLowerCase() });
    },
    filterByRole: (role, userId) => {
        const filtered = filterVentesByRoleUseCase.execute(get().ventes, role, userId);
        set({ filtered });
    },
}));
export const useVenteStore = createVenteStore();
