// src/presentation/pages/reporting/components/ReportStats.tsx
import { Check, Clock, Eye, Download } from "lucide-react";

interface ReportStatsProps {
  stats: {
    generated: number;
    pending: number;
    views: number;
    downloads: number;
  };
}

export const ReportStats = ({ stats }: ReportStatsProps) => {
  const items = [
    { label: "Générés", value: stats.generated, icon: <Check size={12} style={{ display: "inline", color: "#2ECC71" }} /> },
    { label: "En attente", value: stats.pending, icon: <Clock size={12} style={{ display: "inline", color: "#F39C12" }} /> },
    { label: "Vues totales", value: stats.views, icon: <Eye size={12} style={{ display: "inline" }} /> },
    { label: "Téléchargements", value: stats.downloads, icon: <Download size={12} style={{ display: "inline" }} /> },
  ];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12, marginBottom: 24 }}>
      {items.map((item, index) => (
        <div key={index} style={{ padding: "12px 16px", background: "var(--surface)", borderRadius: "var(--radius-md)", border: "1px solid var(--border)", textAlign: "center" }}>
          <div style={{ fontSize: 20, fontWeight: 700, color: "var(--text-1)" }}>{item.value}</div>
          <div style={{ fontSize: 11, color: "var(--text-3)" }}>{item.icon} {item.label}</div>
        </div>
      ))}
    </div>
  );
};