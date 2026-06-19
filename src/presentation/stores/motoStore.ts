// src/presentation/stores/motoStore.ts
import { create } from 'zustand';
import { Moto } from '@/domain/models/Moto';
import { GetMotosUseCase } from '@/domain/usecases/moto/GetMotosUseCase';
import { SearchMotosUseCase } from '@/domain/usecases/moto/SearchMotoUseCase';
import { container } from '@/infrastructure/di/container';

interface MotoState {
  motos: Moto[];
  filtered: Moto[];
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  fetchMotos: () => Promise<void>;
  search: (query: string) => Promise<void>;
}


export const createMotoStore = (
  getMotosUseCase: GetMotosUseCase = container.getMotosUseCase,
  searchMotosUseCase: SearchMotosUseCase = container.searchMotosUseCase
) =>
  create<MotoState>((set, get) => ({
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
      } catch (e: any) {
        set({ error: e.message ?? 'Erreur de chargement', isLoading: false });
      }
    },

    search: async (query: string) => {
      set({ searchQuery: query });
      try {
        const filtered = await searchMotosUseCase.execute(query);
        set({ filtered });
      } catch (e: any) {
        set({ error: e.message ?? 'Erreur de recherche' });
      }
    },
  }));

export const useMotoStore = createMotoStore();