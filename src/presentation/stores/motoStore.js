// src/presentation/stores/motoStore.ts
import { create } from 'zustand';
import { container } from '@/infrastructure/di/container';
export const createMotoStore = (getMotosUseCase = container.getMotosUseCase, searchMotosUseCase = container.searchMotosUseCase) => create((set, get) => ({
    motos: [],
    filtered: [],
    isLoading: false,
    error: null,
    searchQuery: '',
    fetchMotos: async () => {
        set({ isLoading: true, error: null });
        try {
            const motos = await getMotosUseCase.execute();
            set({ motos, filtered: motos, isLoading: false });
        }
        catch (e) {
            set({ error: e.message ?? 'Erreur de chargement', isLoading: false });
        }
    },
    search: async (query) => {
        set({ searchQuery: query });
        try {
            const filtered = await searchMotosUseCase.execute(query);
            set({ filtered });
        }
        catch (e) {
            set({ error: e.message ?? 'Erreur de recherche' });
        }
    },
}));
export const useMotoStore = createMotoStore();
