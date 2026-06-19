// src/domain/usecases/intervention/SearchInterventionsUseCase.ts
import { Intervention } from '../../models/Intervention';

export class SearchInterventionsUseCase {
  execute(interventions: Intervention[], query: string): Intervention[] {
    const q = query.toLowerCase().trim();
    if (!q) return interventions;
    return interventions.filter(
      (i) =>
        i.motoImmatriculation?.toLowerCase().includes(q) ||
        i.type.toLowerCase().includes(q) ||
        i.technicien?.nom.toLowerCase().includes(q)
    );
  }
}