// src/core/helpers/DashboardHelpers.ts
import { DashboardStats } from "@/domain/models/Others";

// Types
interface AlerteStock {
  id: string;
  modele: string;
  stock: number;
}

interface ClientRetard {
  id: string;
  nom: string;
  joursRetard: number;
  montantDu: number;
}

interface TopMoto {
  id: string;
  modele: string;
  quantiteVendue: number;
  ca: number;
}

interface TopCommercial {
  id: string;
  nom: string;
  ventes: number;
  ca: number;
}

interface DashboardData {
  chiffreAffairesMois: number;
  nombreVentesMois: number;
  panierMoyen: number;
  evolutionCA: number;
  evolutionVentes: number;
  motosDisponibles: number;
  motosEnStock: number;
  alertesStockFaible: AlerteStock[];
  contratsActifs: number;
  contratsTotal: number;
  encaissements: number;
  clientsEnRetard: ClientRetard[];
  ventesParMois: any[];
  topMotos: TopMoto[];
  topCommerciaux: TopCommercial[];
}

interface StockInfo {
  stockCritique: number;
  status: "ok" | "warning" | "danger";
}

// Helpers
export const fmt = (n: number) => new Intl.NumberFormat("fr-FR").format(n);

export const fmtCA = (n: number) => {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)} M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)} k`;
  return String(n);
};

export const retardColor = (jours: number): string => {
  if (jours >= 30) return "var(--danger)";
  if (jours >= 10) return "var(--warning)";
  return "var(--success)";
};

export const retardBg = (jours: number): string => {
  if (jours >= 30) return "var(--danger-light)";
  if (jours >= 10) return "var(--warning-light)";
  return "var(--success-light)";
};

export const prepareDashboardData = (stats: DashboardStats | null): DashboardData | null => {
  if (!stats) return null;

  return {
    chiffreAffairesMois: stats.chiffreAffairesMois || 0,
    nombreVentesMois: stats.nombreVentesMois || 0,
    panierMoyen: stats.nombreVentesMois > 0 
      ? Math.round(stats.chiffreAffairesMois / stats.nombreVentesMois) 
      : 0,
    evolutionCA: stats.evolutionCA || 0,
    evolutionVentes: stats.evolutionVentes || 0,
    motosDisponibles: stats.motosDisponibles || 0,
    motosEnStock: stats.motosEnStock || 0,
    alertesStockFaible: stats.alertesStockFaible || [],
    contratsActifs: stats.contratsActifs || 0,
    contratsTotal: stats.contratsTotal || 0,
    encaissements: stats.encaissements || 0,
    clientsEnRetard: stats.clientsEnRetard || [],
    ventesParMois: stats.ventesParMois || [],
    topMotos: stats.topMotos || [],
    topCommerciaux: stats.topCommerciaux || [],
  };
};

export const getStockStatus = (alertes: AlerteStock[]): StockInfo => {
  const stockCritique = alertes.filter((a: AlerteStock) => a.stock <= 3).length;
  return {
    stockCritique,
    status: stockCritique >= 3 ? "danger" : stockCritique >= 1 ? "warning" : "ok",
  };
};