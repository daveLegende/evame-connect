// src/presentation/pages/ventes/helpers/venteHelpers.ts
import { Vente, ModePaiement } from "@/domain/models/Vente";

export const formatPrice = (price: number) => {
  return new Intl.NumberFormat("fr-FR", { style: "currency", currency: "XOF", maximumFractionDigits: 0 }).format(price);
};

export const formatDate = (date: string | null) => {
  if (!date) return "N/A";
  return new Date(date).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' });
};

export const formatDateTime = (date: string | null) => {
  if (!date) return "N/A";
  return new Date(date).toLocaleString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
};

export const calculateVenteStats = (ventes: Vente[]) => {
  const total = ventes.length;
  const payees = ventes.filter(v => v.statut === 'payee').length;
  const enAttente = ventes.filter(v => v.statut === 'en_attente').length;
  const enLeasing = ventes.filter(v => v.statut === 'en_leasing').length;
  const annulees = ventes.filter(v => v.statut === 'annulee').length;
  const montantTotal = ventes.reduce((sum, v) => sum + v.montant, 0);
  const montantPaye = ventes.filter(v => v.statut === 'payee').reduce((sum, v) => sum + v.montant, 0);
  const montantLeasing = ventes.filter(v => v.statut === 'en_leasing').reduce((sum, v) => sum + v.montant, 0);
  const comptant = ventes.filter(v => v.modeAchat === 'comptant').length;
  const leasing = ventes.filter(v => v.modeAchat === 'leasing').length;
  const paiements: Record<ModePaiement, number> = { especes: 0, virement: 0, mobile_money: 0, cheque: 0 };
  ventes.forEach(v => { if (v.statut === 'payee' || v.statut === 'en_leasing') paiements[v.modePaiement] = (paiements[v.modePaiement] || 0) + v.montant; });
  const panierMoyen = total > 0 ? Math.round(montantTotal / total) : 0;
  return { total, payees, enAttente, enLeasing, annulees, montantTotal, montantPaye, montantLeasing, comptant, leasing, paiements, panierMoyen, tauxConversion: total > 0 ? Math.round((payees / total) * 100) : 0 };
};

export const filterVentes = (ventes: Vente[], searchQuery: string, filters: any) => {
  let result = ventes;
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    result = result.filter(v => v.clientNom.toLowerCase().includes(q) || v.commercial.nom.toLowerCase().includes(q) || v.statut.toLowerCase().includes(q));
  }
  if (filters.statut) result = result.filter(v => v.statut === filters.statut);
  if (filters.modeAchat) result = result.filter(v => v.modeAchat === filters.modeAchat);
  if (filters.modePaiement) result = result.filter(v => v.modePaiement === filters.modePaiement);
  if (filters.commercial) result = result.filter(v => v.commercial.nom.toLowerCase().includes(filters.commercial.toLowerCase()));
  if (filters.client) result = result.filter(v => v.clientNom.toLowerCase().includes(filters.client.toLowerCase()));
  if (filters.dateDebut) result = result.filter(v => v.date >= filters.dateDebut);
  if (filters.dateFin) result = result.filter(v => v.date <= filters.dateFin);
  if (filters.montantMin) result = result.filter(v => v.montant >= Number(filters.montantMin));
  if (filters.montantMax) result = result.filter(v => v.montant <= Number(filters.montantMax));
  return result.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};