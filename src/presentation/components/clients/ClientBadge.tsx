// src/presentation/pages/clients/components/ClientBadges.tsx
import { User, Building2 } from "lucide-react";

export const StatusBadge = ({ status }: { status?: 'actif' | 'inactif' }) => {
  if (!status || status === 'actif') {
    return (
      <span style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        padding: "4px 12px",
        borderRadius: 20,
        fontSize: 11,
        fontWeight: 600,
        background: "var(--success-light)",
        color: "var(--success)",
      }}>
        <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--success)" }} />
        Actif
      </span>
    );
  }
  return (
    <span style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 4,
      padding: "4px 12px",
      borderRadius: 20,
      fontSize: 11,
      fontWeight: 600,
      background: "var(--danger-light)",
      color: "var(--danger)",
    }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--danger)" }} />
      Inactif
    </span>
  );
};

export const ClientTypeBadge = ({ type }: { type?: 'particulier' | 'entreprise' }) => {
  if (type === 'entreprise') {
    return (
      <span style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        padding: "2px 10px",
        borderRadius: 12,
        fontSize: 10,
        fontWeight: 600,
        background: "var(--brand-light)",
        color: "var(--brand)",
      }}>
        <Building2 size={12} />
        Entreprise
      </span>
    );
  }
  return (
    <span style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 4,
      padding: "2px 10px",
      borderRadius: 12,
      fontSize: 10,
      fontWeight: 600,
      background: "var(--bg)",
      color: "var(--text-2)",
    }}>
      <User size={12} />
      Particulier
    </span>
  );
};