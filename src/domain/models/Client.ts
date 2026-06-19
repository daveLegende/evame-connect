import { Commercial } from "./Commercial";

export interface Client {
  id: string;
  nom: string;
  prenom: string;
  telephone: string;
  email: string;
  ville: string;
  adresse: string;
  dateCreation: string;
  typeClient?: 'particulier' | 'entreprise';
  numeroPiece?: string;
  statut?: 'actif' | 'inactif';
  commercial?: Commercial;
}

export interface ClientLite {
  id: string;
  nom: string;
  prenom: string;
  telephone: string;
  email: string;
  ville: string;
  adresse: string;
  dateCreation: string;
  typeClient?: 'particulier' | 'entreprise';
  numeroPiece?: string;
  statut?: 'actif' | 'inactif';
  commercialId?: string;
  commercialNom?: string;
}