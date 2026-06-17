export type StatutIntervention = 'nouvelle' | 'en_traitement' | 'terminee' | 'annulee';
export type TypeIntervention = 'maintenance' | 'reparation' | 'revision' | 'urgence';

export interface Intervention {
  id: string;
  clientId: string;
  clientNom: string;
  clientTel: string;
  motoId: string;
  motoModele: string;
  motoImmatriculation?: string;
  probleme: string;
  type: TypeIntervention;
  statut: StatutIntervention;
  date: string;
  dateFinPrevue?: string;
  dateFinReelle?: string;
  commentaire?: string;
  technicienId?: string;
  technicienNom?: string;
  priorite?: 'basse' | 'moyenne' | 'haute';
  piecesUtilisees?: PieceUtilisee[];
}

export interface PieceUtilisee {
  nom: string;
  quantite: number;
  prixUnitaire: number;
  reference?: string;
}
