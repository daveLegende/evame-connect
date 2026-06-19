// src/core/models/Commercial.ts

export interface Commercial {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  matricule: string;
  secteur: string;
  objectif: {
    annuel: number;
    mensuel: number;
  };
  performances: {
    ventes: number;
    leasing: number;
    total: number;
  };
  dateEmbauche: string;
  actif: boolean;
  createdAt: string;
  updatedAt: string;
}