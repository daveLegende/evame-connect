import { FrequencePaiement } from "./LeasingContrat";
import { ModePaiement } from "./Vente";

export interface PaiementLeasing {
  id: string;
  date: string;
  montant: number;
  frequence: FrequencePaiement;
  modePaiement: ModePaiement;
  reference?: string;
  commentaire?: string;
}
