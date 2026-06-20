// src/presentation/pages/ventes/components/VenteBadges.tsx
import { Clock, CheckCircle, XCircle, FileSignature, Banknote, Building2, Smartphone, Receipt } from "lucide-react";
import { StatutVente, ModeAchat, ModePaiement } from "@/domain/models/Vente";

export const StatusBadge = ({ status }: { status: StatutVente }) => {
  const config: Record<StatutVente, { bg: string; color: string; label: string; icon: React.ReactNode }> = {
    en_attente: { bg: "var(--warning-light)", color: "var(--warning)", label: "En attente", icon: <Clock size={12} /> },
    payee: { bg: "var(--success-light)", color: "var(--success)", label: "Payée", icon: <CheckCircle size={12} /> },
    annulee: { bg: "var(--danger-light)", color: "var(--danger)", label: "Annulée", icon: <XCircle size={12} /> },
    en_leasing: { bg: "var(--brand-light)", color: "var(--brand)", label: "En leasing", icon: <FileSignature size={12} /> },
  };
  const style = config[status] || config.en_attente;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "4px 12px", borderRadius: 20, fontSize: 11, fontWeight: 600, background: style.bg, color: style.color }}>
      {style.icon}{style.label}
    </span>
  );
};

export const ModeAchatBadge = ({ mode }: { mode: ModeAchat }) => {
  const config: Record<ModeAchat, { bg: string; color: string; label: string; icon: React.ReactNode }> = {
    comptant: { bg: "var(--success-light)", color: "var(--success)", label: "Comptant", icon: <Banknote size={12} /> },
    leasing: { bg: "var(--brand-light)", color: "var(--brand)", label: "Leasing", icon: <FileSignature size={12} /> },
  };
  const style = config[mode] || config.comptant;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "2px 10px", borderRadius: 12, fontSize: 10, fontWeight: 600, background: style.bg, color: style.color }}>
      {style.icon}{style.label}
    </span>
  );
};

export const ModePaiementBadge = ({ mode }: { mode: ModePaiement }) => {
  const config: Record<ModePaiement, { bg: string; color: string; label: string; icon: React.ReactNode; fontSize?: number }> = {
    especes: { bg: "var(--bg)", color: "var(--text-2)", label: "Espèces", icon: <Banknote size={12} /> },
    virement: { bg: "#D1FAE5", color: "#059669", label: "Virement", icon: <Building2 size={12} /> },
    mobile_money: { bg: "#EDE9FE", color: "#3ab4edff", label: "Mobile Money", icon: <Smartphone size={10} />, fontSize: 8 }, // ← Texte plus petit
    cheque: { bg: "#FEF3C7", color: "#D97706", label: "Chèque", icon: <Receipt size={12} /> },
  };
  const style = config[mode] || config.especes;
  const fontSize = style.fontSize || 10;
  
  return (
    <span style={{ 
      display: "inline-flex", 
      alignItems: "center", 
      gap: 3, 
      padding: "2px 8px", 
      borderRadius: 12, 
      fontSize, 
      fontWeight: 600, 
      background: style.bg, 
      color: style.color,
      whiteSpace: "nowrap",
      letterSpacing: mode === 'mobile_money' ? '0.3px' : 'normal',
    }}>
      {style.icon}
      <span style={{ fontSize }}>{style.label}</span>
    </span>
  );
};