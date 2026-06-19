import { Commercial } from "@/domain/models/Commercial";
import { GetCommerciauxsUseCase } from "@/domain/usecases/commerciaux/GetCommerciauxUseCase";
import { container } from "@/infrastructure/di/container";
import { create } from "zustand";

interface CommercialState {
  commercials: Commercial[];
  filtered: Commercial[];
  isLoading: boolean;
  error: string | null;
  fetchCommercials: () => Promise<void>;
}

export const createCommercialStore = (
  getCommercialsUseCase: GetCommerciauxsUseCase = container.getCommerciauxUseCase,
) =>
  create<CommercialState>((set, get) => ({
    commercials: [],
    filtered: [],
    isLoading: false,
    error: null,

    fetchCommercials: async () => {
      set({ isLoading: true, error: null });
      try {
        const commercials = await getCommercialsUseCase.execute();
        set({ commercials, filtered: commercials, isLoading: false });
      } catch (e: any) {
        set({ error: e.message ?? 'Erreur de chargement', isLoading: false });
      }
    },
  }));

export const useCommercialStore = createCommercialStore();