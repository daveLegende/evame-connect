// src/domain/usecases/vente/FilterVentesByRoleUseCase.ts
import { Role } from '@/core/constants/roles';
import { Vente } from '../../models/Vente';

export class FilterVentesByRoleUseCase {
  execute(ventes: Vente[], role: string, userId: string): Vente[] {
    if (role === Role.COMMERCIAL) {
      return ventes.filter((v) => v.commercial.id === userId);
    }
    return ventes;
  }
}