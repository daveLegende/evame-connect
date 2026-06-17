// export type FrequencePaiement = 'journalier' | 'hebdomadaire' | 'mensuel';

import { PaiementLeasing } from "./LeasingPaiement";

// export interface LeasingContrat {
//   id: string;
//   clientNom: string;
//   motoModele: string;
//   dateDebut: string;
//   dureeJours: number;
//   montantTotal: number;
//   montantJournalier: number;
//   frequence: FrequencePaiement;
//   montantPaye: number;
//   dernierPaiement: string | null;
// }



export type FrequencePaiement = 'journalier' | 'hebdomadaire' | 'mensuel';
export type StatutLeasing = 'actif' | 'termine' | 'en_retard' | 'resilie';

export interface LeasingContrat {
  id: string;
  clientId: string;
  clientNom: string;
  clientTel: string;
  motoId: string;
  motoModele: string;
  venteId?: string;             // Référence à la vente associée
  dateDebut: string;
  dureeJours: number;           // 180 jours par défaut
  dateFinPrevue?: string;       // Calculée
  montantTotal: number;          // 360 000 FCFA pour 180 jours à 2000/jour
  montantJournalier: number;
  frequence: FrequencePaiement;
  montantPaye: number;
  resteAPayer: number;          // Calculé
  progression: number;          // Pourcentage calculé
  statut: StatutLeasing;
  dernierPaiement: string | null;
  prochainPaiement?: string;
  historiquePaiements?: PaiementLeasing[];
  observations?: string;
}