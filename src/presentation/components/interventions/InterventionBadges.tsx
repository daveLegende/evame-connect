// src/presentation/pages/interventions/components/InterventionBadges.tsx
import { Clock, Activity, CheckCircle, XCircle, Wrench, Settings, CheckSquare, Zap, Flag } from "lucide-react";
import { StatutIntervention, TypeIntervention } from "@/domain/models/Intervention";

export const StatusBadge = ({ status }: { status: StatutIntervention }) => {
  const config: Record<StatutIntervention, { bg: string; color: string; label: string; icon: React.ReactNode }> = {
    nouvelle: { bg: "var(--brand-light)", color: "var(--brand)", label: "Nouvelle", icon: <Clock size={12} /> },
    en_traitement: { bg: "var(--warning-light)", color: "var(--warning)", label: "En traitement", icon: <Activity size={12} /> },
    terminee: { bg: "var(--success-light)", color: "var(--success)", label: "Terminée", icon: <CheckCircle size={12} /> },
    annulee: { bg: "var(--danger-light)", color: "var(--danger)", label: "Annulée", icon: <XCircle size={12} /> },
  };
  const style = config[status] || config.nouvelle;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "4px 12px", borderRadius: 20, fontSize: 11, fontWeight: 600, background: style.bg, color: style.color }}>
      {style.icon}{style.label}
    </span>
  );
};

export const TypeBadge = ({ type }: { type: TypeIntervention }) => {
  const config: Record<TypeIntervention, { bg: string; color: string; label: string; icon: React.ReactNode }> = {
    maintenance: { bg: "var(--brand-light)", color: "var(--brand)", label: "Maintenance", icon: <Settings size={12} /> },
    reparation: { bg: "#FEF3C7", color: "#D97706", label: "Réparation", icon: <Wrench size={12} /> },
    revision: { bg: "#D1FAE5", color: "#059669", label: "Révision", icon: <CheckSquare size={12} /> },
    urgence: { bg: "#FEE2E2", color: "#DC2626", label: "Urgence", icon: <Zap size={12} /> },
  };
  const style = config[type] || config.maintenance;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "2px 10px", borderRadius: 12, fontSize: 10, fontWeight: 600, background: style.bg, color: style.color }}>
      {style.icon}{style.label}
    </span>
  );
};

export const PriorityBadge = ({ priority }: { priority?: 'basse' | 'moyenne' | 'haute' }) => {
  if (!priority) return null;
  const config: Record<'basse' | 'moyenne' | 'haute', { bg: string; color: string; label: string }> = {
    basse: { bg: "var(--bg)", color: "var(--text-3)", label: "Basse" },
    moyenne: { bg: "var(--warning-light)", color: "var(--warning)", label: "Moyenne" },
    haute: { bg: "var(--danger-light)", color: "var(--danger)", label: "Haute" },
  };
  const style = config[priority];
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "2px 10px", borderRadius: 12, fontSize: 10, fontWeight: 600, background: style.bg, color: style.color }}>
      <Flag size={12} />{style.label}
    </span>
  );
};