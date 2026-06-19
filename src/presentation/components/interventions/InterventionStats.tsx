// src/presentation/pages/interventions/components/InterventionStats.tsx
import { ToolCase, Clock, Activity, CheckCircle, Zap, Flag, CheckSquare, Timer } from "lucide-react";

interface Stats {
  total: number;
  nouvelles: number;
  enTraitement: number;
  terminees: number;
  urgentes: number;
  hautePriorite: number;
  tauxResolution: number;
  tempsMoyen: number;
}

interface InterventionStatsProps {
  stats: Stats;
}

export const InterventionStats = ({ stats }: InterventionStatsProps) => {
  const items = [
    { label: "Total", value: stats.total, icon: <ToolCase size={18} />, color: "var(--brand)" },
    { label: "Nouvelles", value: stats.nouvelles, icon: <Clock size={18} />, color: "var(--brand)" },
    { label: "En traitement", value: stats.enTraitement, icon: <Activity size={18} />, color: "var(--warning)" },
    { label: "Terminées", value: stats.terminees, icon: <CheckCircle size={18} />, color: "var(--success)" },
    { label: "Urgentes", value: stats.urgentes, icon: <Zap size={18} />, color: "var(--danger)" },
    { label: "Haute priorité", value: stats.hautePriorite, icon: <Flag size={18} />, color: "var(--danger)" },
    { label: "Taux résolution", value: `${stats.tauxResolution}%`, icon: <CheckSquare size={18} />, color: "var(--success)" },
    { label: "Temps moyen", value: `${Math.round(stats.tempsMoyen)}j`, icon: <Timer size={18} />, color: "var(--purple)" },
  ];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 12 }}>
      {items.map((stat, index) => (
        <div key={index} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: "12px 16px", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: 8, background: `${stat.color}18`, display: "flex", alignItems: "center", justifyContent: "center", color: stat.color }}>{stat.icon}</div>
          <div>
            <p style={{ fontSize: 16, fontWeight: 700, color: "var(--text-1)", margin: 0 }}>{stat.value}</p>
            <p style={{ fontSize: 10, color: "var(--text-3)", margin: 0 }}>{stat.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
};