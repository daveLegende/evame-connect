// src/presentation/pages/techniciens/components/TechnicienStats.tsx
import { Users, CheckCircle, Activity, Star } from "lucide-react";

interface TechnicienStatsProps {
  stats: {
    total: number;
    actifs: number;
    interventionsEnCours: number;
    satisfactionMoyenne: number;
  };
}

export const TechnicienStats = ({ stats }: TechnicienStatsProps) => {
  const items = [
    { label: "Total techniciens", value: stats.total, icon: <Users size={18} />, color: "var(--brand)" },
    { label: "Actifs", value: stats.actifs, icon: <CheckCircle size={18} />, color: "#2ECC71" },
    { label: "En cours", value: stats.interventionsEnCours, icon: <Activity size={18} />, color: "#3498DB" },
    { label: "⭐ Satisfaction", value: stats.satisfactionMoyenne.toFixed(1), icon: <Star size={18} />, color: "#F1C40F" },
  ];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12, marginBottom: 24 }}>
      {items.map((stat, index) => (
        <div key={index} style={{ padding: "16px 20px", background: "var(--surface)", borderRadius: "var(--radius-md)", border: "1px solid var(--border)", textAlign: "center" }}>
          <div style={{ fontSize: 24, fontWeight: 700, color: "var(--text-1)" }}>{stat.value}</div>
          <div style={{ fontSize: 12, color: "var(--text-3)" }}>{stat.label}</div>
        </div>
      ))}
    </div>
  );
};