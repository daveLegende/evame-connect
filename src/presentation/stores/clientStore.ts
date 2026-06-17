import { ClientRepositoryImpl } from "@/data/repositories/ClientRepositoryImpl";
import { Client } from "@/domain/models/Client";
import { create } from "zustand";


const clientRepo = new ClientRepositoryImpl();

interface ClientState {
  clients: Client[];
  filtered: Client[];
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  fetchClients: () => Promise<void>;
  search: (query: string) => void;
}

export const useClientStore = create<ClientState>((set, get) => ({
  clients: [],
  filtered: [],
  isLoading: false,
  error: null,
  searchQuery: '',

  fetchClients: async () => {
    set({ isLoading: true, error: null });
    try {
      const clients = await clientRepo.getAll();
      set({ clients, filtered: clients, isLoading: false });
    } catch (e: any) {
      set({ error: e.message, isLoading: false });
    }
  },

  search: (query) => {
    const { clients } = get();
    const q = query.toLowerCase();
    const filtered = q
      ? clients.filter((c) => c.nom.toLowerCase().includes(q) || c.prenom.toLowerCase().includes(q))
      : clients;
    set({ filtered, searchQuery: query });
  },
}));
