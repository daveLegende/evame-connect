
export interface Moto {
  id: string;
  modele: string;
  marque: string;
  couleur: string;
  prix: number;
  prixLeasingJour?: number;
  image: string;
  disponible: boolean;
  stock: number;
  categorie?: 'city' | 'sport' | 'cargo' | 'agri' | 'elite' | 'eco';
  annee?: number;
  cylindree?: number;
  dateAjout?: string;
}


