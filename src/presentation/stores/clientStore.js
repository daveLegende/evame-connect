// src/presentation/stores/clientStore.ts
import { create } from 'zustand';
import { container } from '@/infrastructure/di/container';
export const createClientStore = (getClientsUseCase = container.getClientsUseCase, getCommercialClientsUseCase = container.getCommercialClientsUseCase, searchClientsUseCase = container.searchClientsUseCase, createClientUseCase = container.createClientUseCase) => create((set, get) => ({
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
        }
        catch (e) {
            set({ error: e.message ?? 'Erreur de chargement', isLoading: false });
        }
    },
    fetchCommercialClients: async (id) => {
        set({ isLoading: true, error: null });
        try {
            const clients = await getCommercialClientsUseCase.execute(id);
            set({ clients, filtered: clients, isLoading: false });
        }
        catch (e) {
            set({ error: e.message ?? 'Erreur de chargement', isLoading: false });
        }
    },
    search: (query) => {
        const filtered = searchClientsUseCase.execute(get().clients, query);
        set({ filtered, searchQuery: query });
    },
    createClient: async (client) => {
        const { clients, search } = get();
        set({ isLoading: true, error: null });
        try {
            const newClient = await createClientUseCase.execute(client);
            const updatedClients = [...clients, newClient];
            set({ clients: updatedClients, filtered: updatedClients, isLoading: false });
            search(get().searchQuery);
        }
        catch (e) {
            set({ error: e.message ?? 'Erreur de création', isLoading: false });
        }
    }
}));
export const useClientStore = createClientStore();
