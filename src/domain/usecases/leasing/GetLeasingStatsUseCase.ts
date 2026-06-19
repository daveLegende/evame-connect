// src/domain/usecases/leasing/GetLeasingStatsUseCase.ts
import { LeasingContrat } from '../../models/LeasingContrat';

interface LeasingStats {
  actifs: number;
  enRetard: number;
  totalEncaisse: number;
}

export class GetLeasingStatsUseCase {
  execute(contrats: LeasingContrat[]): LeasingStats {
    const actifs = contrats.filter((c) => c.montantPaye < c.montantTotal).length;

    const enRetard = contrats.filter((c) => {
      if (!c.dernierPaiement) return true;
      const diff = (Date.now() - new Date(c.dernierPaiement).getTime()) / 86_400_000;
      if (c.frequence === 'journalier') return diff > 2;
      if (c.frequence === 'hebdomadaire') return diff > 9;
      return diff > 35;
    }).length;

    const totalEncaisse = contrats.reduce((s, c) => s + c.montantPaye, 0);

    return { actifs, enRetard, totalEncaisse };
  }
}