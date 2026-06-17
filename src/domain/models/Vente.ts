// export type ModeAchat = 'comptant' | 'leasing';

// export interface Vente {
//   id: string;
//   clientNom: string;
//   clientTel: string;
//   motoId: string;
//   motoModele: string;
//   montant: number;
//   modeAchat: ModeAchat;
//   date: string;
//   commercialId: string;
// }


export type ModeAchat = 'comptant' | 'leasing';
export type ModePaiement = 'especes' | 'virement' | 'mobile_money' | 'cheque';
export type StatutVente = 'en_attente' | 'payee' | 'annulee' | 'en_leasing';

export interface Vente {
  id: string;
  clientId: string;
  clientNom: string;
  clientTel: string;
  motoId: string;
  motoModele: string;
  motoMarque?: string;
  montant: number;
  modeAchat: ModeAchat;          // 'comptant' ou 'leasing'
  modePaiement: ModePaiement;     // Moyen de paiement
  statut: StatutVente;
  date: string;
  commercialId: string;
  commercialNom: string;
  // Si c'est un leasing, on référence le contrat
  leasingId?: string;
  // Détails supplémentaires
  remise?: number;
  montantNet?: number;
  observations?: string;
}
