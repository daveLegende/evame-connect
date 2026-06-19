// src/presentation/stores/venteStore.ts
import { create } from 'zustand';
import { Vente } from '@/domain/models/Vente';
import { FilterVentesByRoleUseCase } from '@/domain/usecases/vente/FilterVentesByRoleUseCase';
import { container } from '@/infrastructure/di/container';
import { GetVentesUseCase } from '@/domain/usecases/vente/GetAllVenteUseCase';
import { GetCommercialVentesUseCase } from '@/domain/usecases/vente/GetCommercialVenteUseCase';
import { SearchVentesUseCase } from '@/domain/usecases/vente/SearchVenteUsecase';

interface VenteState {
  ventes: Vente[];
  filtered: Vente[];
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  fetchVentes: () => Promise<void>;
  fetchCommercialVentes: (commercialId: string) => Promise<void>;
  search: (query: string) => void;
  filterByRole: (role: string, userId: string) => void;
}

export const createVenteStore = (
  getVentesUseCase: GetVentesUseCase = container.getVentesUseCase,
  getCommercialVentesUseCase: GetCommercialVentesUseCase = container.getCommercialVentesUseCase,
  searchVentesUseCase: SearchVentesUseCase = container.searchVentesUseCase,
  filterVentesByRoleUseCase: FilterVentesByRoleUseCase = container.filterVentesByRoleUseCase
) =>
  create<VenteState>((set, get) => ({
    ventes: [],
    filtered: [],
    isLoading: false,
    error: null,
    searchQuery: '',

    fetchVentes: async () => {
      set({ isLoading: true, error: null });
      try {
        const ventes = await getVentesUseCase.execute();
        set({ ventes, filtered: ventes, isLoading: false });
      } catch (e: any) {
        set({ error: 'Erreur lors du chargement des ventes', isLoading: false });
      }
    },

    fetchCommercialVentes: async (commercialId) => {
      set({ isLoading: true, error: null });
      try {
        const ventes = await getCommercialVentesUseCase.execute(commercialId);
        set({ ventes, filtered: ventes, isLoading: false });
      } catch (e: any) {
        set({ error: 'Erreur lors du chargement des ventes du commercial', isLoading: false });
      }
    },

    search: (query) => {
      const filtered = searchVentesUseCase.execute(get().ventes, query);
      set({ filtered, searchQuery: query.trim().toLowerCase() });
    },

    filterByRole: (role, userId) => {
      const filtered = filterVentesByRoleUseCase.execute(get().ventes, role, userId);
      set({ filtered });
    },
  }));

export const useVenteStore = createVenteStore();