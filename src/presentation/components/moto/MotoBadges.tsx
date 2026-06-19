// src/presentation/pages/motos/components/MotoBadges.tsx
import { XCircle, CheckCircle, AlertTriangle } from "lucide-react";

export const StatusBadge = ({ disponible, stock }: { disponible: boolean; stock: number }) => {
  if (!disponible || stock === 0) {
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
        <XCircle size={12} />
        Indisponible
      </span>
    );
  }
  if (stock <= 3) {
    return (
      <span style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        padding: "4px 12px",
        borderRadius: 20,
        fontSize: 11,
        fontWeight: 600,
        background: "var(--warning-light)",
        color: "var(--warning)",
      }}>
        <AlertTriangle size={12} />
        Stock faible ({stock})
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
      background: "var(--success-light)",
      color: "var(--success)",
    }}>
      <CheckCircle size={12} />
      Disponible ({stock})
    </span>
  );
};

export const CategoryBadge = ({ category }: { category?: string }) => {
  const colors: Record<string, { bg: string; color: string; label: string }> = {
    city: { bg: "var(--brand-light)", color: "var(--brand)", label: "City" },
    sport: { bg: "#FEE2E2", color: "#DC2626", label: "Sport" },
    cargo: { bg: "#FEF3C7", color: "#D97706", label: "Cargo" },
    agri: { bg: "#D1FAE5", color: "#059669", label: "Agri" },
    elite: { bg: "#EDE9FE", color: "#7C3AED", label: "Elite" },
    eco: { bg: "#D1FAE5", color: "#059669", label: "Eco" },
  };

  const style = category ? colors[category] : colors.city;

  return (
    <span style={{
      display: "inline-flex",
      padding: "2px 10px",
      borderRadius: 12,
      fontSize: 10,
      fontWeight: 600,
      background: style.bg,
      color: style.color,
    }}>
      {style.label}
    </span>
  );
};