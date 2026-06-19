// src/presentation/pages/leasing/helpers/leasingHelpers.tsx
import { LeasingContrat, StatutLeasing, FrequencePaiement } from "@/domain/models/LeasingContrat";
import { CheckCircle, XCircle, AlertCircle, Clock, Calendar, CalendarDays } from "lucide-react";

export const formatPrice = (price: number) => {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "XOF",
    maximumFractionDigits: 0,
  }).format(price);
};

export const formatDate = (date: string | null) => {
  if (!date) return "N/A";
  return new Date(date).toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

export const getDaysRemaining = (contrat: LeasingContrat) => {
  const start = new Date(contrat.dateDebut);
  const end = new Date(start);
  end.setDate(end.getDate() + contrat.dureeJours);
  const now = new Date();
  return Math.ceil((end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
};

export const StatusBadge = ({ status }: { status: StatutLeasing }) => {
  const config: Record<StatutLeasing, { bg: string; color: string; label: string; icon: React.ReactNode }> = {
    actif: { bg: "var(--success-light)", color: "var(--success)", label: "Actif", icon: <CheckCircle size={12} /> },
    termine: { bg: "var(--bg)", color: "var(--text-3)", label: "Terminé", icon: <CheckCircle size={12} /> },
    en_retard: { bg: "var(--danger-light)", color: "var(--danger)", label: "En retard", icon: <AlertCircle size={12} /> },
    resilie: { bg: "var(--warning-light)", color: "var(--warning)", label: "Résilié", icon: <XCircle size={12} /> },
  };
  const style = config[status] || config.actif;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "4px 12px", borderRadius: 20, fontSize: 11, fontWeight: 600, background: style.bg, color: style.color }}>
      {style.icon}{style.label}
    </span>
  );
};

export const FrequencyBadge = ({ frequency }: { frequency: FrequencePaiement }) => {
  const config: Record<FrequencePaiement, { label: string; icon: React.ReactNode }> = {
    journalier: { label: "Journalier", icon: <Clock size={12} /> },
    hebdomadaire: { label: "Hebdomadaire", icon: <CalendarDays size={12} /> },
    mensuel: { label: "Mensuel", icon: <Calendar size={12} /> },
  };
  const style = config[frequency] || config.mensuel;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "2px 10px", borderRadius: 12, fontSize: 10, fontWeight: 600, background: "var(--brand-light)", color: "var(--brand)" }}>
      {style.icon}{style.label}
    </span>
  );
};

export const ProgressBar = ({ value, max }: { value: number; max: number }) => {
  const percentage = Math.min((value / max) * 100, 100);
  const color = percentage >= 80 ? "var(--success)" : percentage >= 50 ? "var(--warning)" : "var(--brand)";
  return (
    <div style={{ width: 120, height: 6, borderRadius: 3, background: "var(--bg)", overflow: "hidden", position: "relative" }}>
      <div style={{ width: `${percentage}%`, height: "100%", background: color, borderRadius: 3, transition: "width 0.3s ease" }} />
      <span style={{ position: "absolute", right: 0, top: -14, fontSize: 9, color: "var(--text-3)", fontWeight: 500 }}>{Math.round(percentage)}%</span>
    </div>
  );
};

export const calculateStats = (contrats: LeasingContrat[]) => {
  const total = contrats.length;
  const actifs = contrats.filter(c => c.statut === 'actif').length;
  const enRetard = contrats.filter(c => c.statut === 'en_retard').length;
  const termines = contrats.filter(c => c.statut === 'termine').length;
  const resilies = contrats.filter(c => c.statut === 'resilie').length;
  const totalEncaisse = contrats.reduce((sum, c) => sum + c.montantPaye, 0);
  const totalRestant = contrats.reduce((sum, c) => sum + c.resteAPayer, 0);
  const tauxRecouvrement = totalEncaisse + totalRestant > 0 ? (totalEncaisse / (totalEncaisse + totalRestant)) * 100 : 0;
  return { total, actifs, enRetard, termines, resilies, totalEncaisse, totalRestant, tauxRecouvrement };
};

export const filterContrats = (contrats: LeasingContrat[], searchQuery: string, filters: any) => {
  let result = contrats;
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    result = result.filter(c => c.clientNom.toLowerCase().includes(q) || c.motoModele.toLowerCase().includes(q) || c.clientTel.includes(q));
  }
  if (filters.statut) result = result.filter(c => c.statut === filters.statut);
  if (filters.frequence) result = result.filter(c => c.frequence === filters.frequence);
  if (filters.client) result = result.filter(c => c.clientNom.toLowerCase().includes(filters.client.toLowerCase()));
  if (filters.moto) result = result.filter(c => c.motoModele.toLowerCase().includes(filters.moto.toLowerCase()));
  if (filters.montantMin) result = result.filter(c => c.montantTotal >= Number(filters.montantMin));
  if (filters.montantMax) result = result.filter(c => c.montantTotal <= Number(filters.montantMax));
  return result.sort((a, b) => new Date(b.dateDebut).getTime() - new Date(a.dateDebut).getTime());
};