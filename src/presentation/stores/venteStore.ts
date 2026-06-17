import { VenteRepositoryImpl } from "@/data/repositories/VenteRepositoryImpl";
import { Vente } from "@/domain/models/Vente";
import { create } from "zustand";


const venteRepo = new VenteRepositoryImpl();

interface VenteState {
  ventes: Vente[];
  filtered: Vente[];
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  fetchVentes: () => Promise<void>;
  search: (query: string) => void;
}

export const useVenteStore = create<VenteState>((set, get) => ({
  ventes: [],
  filtered: [],
  isLoading: false,
  error: null,
  searchQuery: '',

  fetchVentes: async () => {
    set({ isLoading: true, error: null });
    try {
      const ventes = await venteRepo.getAll();
      set({ ventes, filtered: ventes, isLoading: false });
    } catch (e: any) {
      set({ error: e.message, isLoading: false });
    }
  },

  search: (query) => {
    const { ventes } = get();
    const q = query.toLowerCase();
    const filtered = q
      ? ventes.filter((m) => m.clientNom?.toLowerCase().includes(q) || m.commercialNom?.toLowerCase().includes(q) || m.statut?.toLowerCase().includes(q))
      : ventes;
    set({ filtered, searchQuery: query });
  },
}));
