// export type FrequencePaiement = 'journalier' | 'hebdomadaire' | 'mensuel';

import { Commercial } from "./Commercial";
import { PaiementLeasing } from "./LeasingPaiement";



export type FrequencePaiement = 'journalier' | 'hebdomadaire' | 'mensuel';
export type StatutLeasing = 'actif' | 'termine' | 'en_retard' | 'resilie';

export interface LeasingContrat {
  id: string;
  clientId: string;
  clientNom: string;
  clientTel: string;
  motoId: string;
  motoModele: string;
  venteId?: string; 
  dateDebut: string;
  dureeJours: number;           
  dateFinPrevue?: string;       
  montantTotal: number;          
  montantJournalier: number;
  frequence: FrequencePaiement;
  montantPaye: number;
  resteAPayer: number;          
  progression: number;          
  statut: StatutLeasing;
  dernierPaiement: string | null;
  prochainPaiement?: string;
  historiquePaiements?: PaiementLeasing[];
  observations?: string;
  commercial?: Commercial;
}


export interface LeasingContratLite {
  id: string;
  clientId: string;
  clientNom: string;
  clientTel: string;
  motoId: string;
  motoModele: string;
  venteId?: string;             
  dateDebut: string;
  dureeJours: number;           
  dateFinPrevue?: string;       
  montantTotal: number;          
  montantJournalier: number;
  frequence: FrequencePaiement;
  montantPaye: number;
  resteAPayer: number;          
  progression: number;          
  statut: StatutLeasing;
  dernierPaiement: string | null;
  prochainPaiement?: string;
  historiquePaiements?: PaiementLeasing[];
  observations?: string;
  commercialId?: string;
}