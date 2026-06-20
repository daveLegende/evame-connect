import { container } from "@/infrastructure/di/container";
import { create } from "zustand";
export const createTechnicienStore = (getTechniciensUseCase = container.getTechniciensUseCase) => create((set, get) => ({
    techniciens: [],
    filtered: [],
    isLoading: false,
    error: null,
    fetchTechniciens: async () => {
        set({ isLoading: true, error: null });
        try {
            const techniciens = await getTechniciensUseCase.execute();
            set({ techniciens, filtered: techniciens, isLoading: false });
        }
        catch (e) {
            set({ error: e.message ?? 'Erreur de chargement', isLoading: false });
        }
    },
}));
export const useTechnicienStore = createTechnicienStore();
