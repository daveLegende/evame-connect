export interface DashboardStats {
  // Activité commerciale
  chiffreAffaires: number;
  chiffreAffairesMois: number;
  nombreVentes: number;
  nombreVentesMois: number;
  evolutionCA: number;      // en pourcentage
  evolutionVentes: number;   // en pourcentage
  
  // Stock
  motosDisponibles: number;
  motosVendues: number;
  motosEnStock: number;
  alertesStockFaible: MotoStockFaible[];
  
  // Leasing
  contratsActifs: number;
  contratsTotal: number;
  encaissements: number;
  clientsEnRetard: ClientRetard[];
  
  // Tendances
  ventesParMois: VentesMois[];
  topMotos: TopMoto[];
  topCommerciaux: TopCommercial[];
}


export interface MotoStockFaible {
  id: string;
  modele: string;
  stock: number;
  seuil: number;
}

export interface ClientRetard {
  id: string;
  nom: string;
  montantDu: number;
  joursRetard: number;
}

export interface VentesMois {
  mois: string;
  ventes: number;
  ca: number;
}

export interface TopMoto {
  id: string;
  modele: string;
  quantiteVendue: number;
  ca: number;
}

export interface TopCommercial {
  id: string;
  nom: string;
  ventes: number;
  ca: number;
}

// KPI pour l'affichage
export interface KPI {
  label: string;
  value: string | number;
  sub?: string;
  trend?: number;
  status?: 'ok' | 'warning' | 'danger';
  icon: string;
  accent: string;
}