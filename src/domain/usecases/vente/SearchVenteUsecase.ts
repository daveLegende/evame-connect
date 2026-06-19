// src/domain/usecases/vente/SearchVentesUseCase.ts
import { Vente } from '../../models/Vente';

export class SearchVentesUseCase {
  execute(ventes: Vente[], query: string): Vente[] {
    const q = query.toLowerCase().trim();
    if (!q) return ventes;
    return ventes.filter(
      (v) =>
        v.clientNom.toLowerCase().includes(q) ||
        v.commercial.nom.toLowerCase().includes(q) ||
        v.commercial.prenom.toLowerCase().includes(q) ||
        v.motoModele.toLowerCase().includes(q) ||
        v.statut.includes(q)
    );
  }
}