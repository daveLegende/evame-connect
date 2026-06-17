import { create } from 'zustand';
import { LeasingContrat } from '@/domain/models/LeasingContrat';
import { LeasingRepositoryImpl } from '@/data/repositories/LeasingRepositoryImpl';

const leasingRepo = new LeasingRepositoryImpl();

interface LeasingState {
  contrats: LeasingContrat[];
  isLoading: boolean;
  error: string | null;
  fetchContrats: () => Promise<void>;
  createContrat: (contrat: Omit<LeasingContrat, 'id'>) => Promise<void>;
  getStats: () => { actifs: number; enRetard: number; totalEncaisse: number };
}

export const useLeasingStore = create<LeasingState>((set, get) => ({
  contrats: [],
  isLoading: false,
  error: null,

  fetchContrats: async () => {
    set({ isLoading: true, error: null });
    try {
      const contrats = await leasingRepo.getAll();
      set({ contrats, isLoading: false });
    } catch (e: any) {
      set({ error: e.message, isLoading: false });
    }
  },

  createContrat: async (contrat) => {
    const created = await leasingRepo.create(contrat);
    set((s) => ({ contrats: [...s.contrats, created] }));
  },

  getStats: () => {
    const { contrats } = get();
    const actifs = contrats.filter((c) => c.montantPaye < c.montantTotal).length;
    const enRetard = contrats.filter((c) => {
      if (!c.dernierPaiement) return true;
      const last = new Date(c.dernierPaiement);
      const diff = (Date.now() - last.getTime()) / (1000 * 60 * 60 * 24);
      return c.frequence === 'journalier' ? diff > 2 : c.frequence === 'hebdomadaire' ? diff > 9 : diff > 35;
    }).length;
    const totalEncaisse = contrats.reduce((s, c) => s + c.montantPaye, 0);
    return { actifs, enRetard, totalEncaisse };
  },
}));
