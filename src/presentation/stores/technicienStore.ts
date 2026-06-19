import { Technicien } from "@/domain/models/Technicien";
import { GetTechniciensUseCase } from "@/domain/usecases/technicien/GetTechniciensUseCase";
import { container } from "@/infrastructure/di/container";
import { create } from "zustand";

interface TechnicienState {
  techniciens: Technicien[];
  filtered: Technicien[];
  isLoading: boolean;
  error: string | null;
  fetchTechniciens: () => Promise<void>;
}

export const createTechnicienStore = (
  getTechniciensUseCase: GetTechniciensUseCase = container.getTechniciensUseCase,
) =>
  create<TechnicienState>((set, get) => ({
    techniciens: [],
    filtered: [],
    isLoading: false,
    error: null,

    fetchTechniciens: async () => {
      set({ isLoading: true, error: null });
      try {
        const techniciens = await getTechniciensUseCase.execute();
        set({ techniciens, filtered: techniciens, isLoading: false });
      } catch (e: any) {
        set({ error: e.message ?? 'Erreur de chargement', isLoading: false });
      }
    },
  }));

export const useTechnicienStore = createTechnicienStore();