// src/domain/usecases/vente/FilterVentesByRoleUseCase.ts
import { Role } from '@/core/constants/roles';
export class FilterVentesByRoleUseCase {
    execute(ventes, role, userId) {
        if (role === Role.COMMERCIAL) {
            return ventes.filter((v) => v.commercial.id === userId);
        }
        return ventes;
    }
}
