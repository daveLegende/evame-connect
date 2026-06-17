import { create } from 'zustand';
import { Moto } from '@/domain/models/Moto';
import { MotoRepositoryImpl } from '@/data/repositories/MotoRepositoryImpl';

const motoRepo = new MotoRepositoryImpl();

interface MotoState {
  motos: Moto[];
  filtered: Moto[];
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  fetchMotos: () => Promise<void>;
  search: (query: string) => void;
}

export const useMotoStore = create<MotoState>((set, get) => ({
  motos: [],
  filtered: [],
  isLoading: false,
  error: null,
  searchQuery: '',

  fetchMotos: async () => {
    set({ isLoading: true, error: null });
    try {
      const motos = await motoRepo.getAll();
      set({ motos, filtered: motos, isLoading: false });
    } catch (e: any) {
      set({ error: e.message, isLoading: false });
    }
  },

  search: (query) => {
    const { motos } = get();
    const q = query.toLowerCase();
    const filtered = q
      ? motos.filter((m) => m.modele.toLowerCase().includes(q) || m.couleur.toLowerCase().includes(q))
      : motos;
    set({ filtered, searchQuery: query });
  },
}));
