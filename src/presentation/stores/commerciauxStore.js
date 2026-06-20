import { container } from "@/infrastructure/di/container";
import { create } from "zustand";
export const createCommercialStore = (getCommercialsUseCase = container.getCommerciauxUseCase) => create((set, get) => ({
    commercials: [],
    filtered: [],
    isLoading: false,
    error: null,
    fetchCommercials: async () => {
        set({ isLoading: true, error: null });
        try {
            const commercials = await getCommercialsUseCase.execute();
            set({ commercials, filtered: commercials, isLoading: false });
        }
        catch (e) {
            set({ error: e.message ?? 'Erreur de chargement', isLoading: false });
        }
    },
}));
export const useCommercialStore = createCommercialStore();
