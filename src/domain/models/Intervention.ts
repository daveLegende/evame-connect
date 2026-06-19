import { Technicien } from "./Technicien";

export type StatutIntervention = 'nouvelle' | 'en_traitement' | 'terminee' | 'annulee';
export type TypeIntervention = 'maintenance' | 'reparation' | 'revision' | 'urgence';
export type PrioriteIntervention = 'basse' | 'moyenne' | 'haute';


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
  // technicienId?: string;
  // technicienNom?: string;
  technicien?: Technicien;
  priorite?: PrioriteIntervention;
  piecesUtilisees?: PieceUtilisee[];
}


export interface InterventionLite {
  id: string;
  clientId: string;
  clientNom: string;
  motoId: string;
  motoModele: string;
  type: TypeIntervention;
  statut: StatutIntervention;
  date: string;
  technicienId?: string;
  technicienNom?: string;
  priorite: PrioriteIntervention;
}

export interface PieceUtilisee {
  nom: string;
  quantite: number;
  prixUnitaire: number;
  reference?: string;
}
