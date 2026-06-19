// src/presentation/stores/clientStore.ts
import { create } from 'zustand';
import { Client } from '@/domain/models/Client';
import { container } from '@/infrastructure/di/container';
import { GetCommercialClientsUseCase } from '@/domain/usecases/client/GetCommercialClientUsecase';
import { SearchClientsUseCase } from '@/domain/usecases/client/SearchClintUsecase';
import { GetAllClientUseCase } from '@/domain/usecases/client/GetAllClientUseCase';

interface ClientState {
  clients: Client[];
  filtered: Client[];
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  fetchClients: () => Promise<void>;
  fetchCommercialClients: (id: string) => Promise<void>;
  search: (query: string) => void;
}

export const createClientStore = (
  getClientsUseCase: GetAllClientUseCase = container.getClientsUseCase,
  getCommercialClientsUseCase: GetCommercialClientsUseCase = container.getCommercialClientsUseCase,
  searchClientsUseCase: SearchClientsUseCase = container.searchClientsUseCase
) =>
  create<ClientState>((set, get) => ({
    clients: [],
    filtered: [],
    isLoading: false,
    error: null,
    searchQuery: '',

    fetchClients: async () => {
      set({ isLoading: true, error: null });
      try {
        const clients = await getClientsUseCase.execute();
        set({ clients, filtered: clients, isLoading: false });
      } catch (e: any) {
        set({ error: e.message ?? 'Erreur de chargement', isLoading: false });
      }
    },

    fetchCommercialClients: async (id) => {
      set({ isLoading: true, error: null });
      try {
        const clients = await getCommercialClientsUseCase.execute(id);
        set({ clients, filtered: clients, isLoading: false });
      } catch (e: any) {
        set({ error: e.message ?? 'Erreur de chargement', isLoading: false });
      }
    },

    search: (query) => {
      const filtered = searchClientsUseCase.execute(get().clients, query);
      set({ filtered, searchQuery: query });
    },
  }));

export const useClientStore = createClientStore();