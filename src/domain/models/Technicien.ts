// src/core/models/Technicien.ts

export interface Technicien {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  specialite: ('mecanique' | 'electronique' | 'carrosserie' | 'diagnostic' | 'generaliste')[];
  niveaux: {
    [key: string]: 'junior' | 'confirmé' | 'expert';
  };
  disponibilite: {
    jours: string[];
    heures: {
      debut: string;
      fin: string;
    };
  };
  interventionsEnCours: number;
  interventionsRealisees: number;
  tauxSatisfaction: number; // Sur 5
  dateEmbauche: string;
  actif: boolean;
  createdAt: string;
  updatedAt: string;
}