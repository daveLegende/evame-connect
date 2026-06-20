// src/presentation/pages/leasing/components/LeasingStats.tsx
import { FileSignature, CheckCircle, AlertCircle, Percent, CreditCard } from "lucide-react";

interface LeasingStatsProps {
  stats: {
    total: number;
    actifs: number;
    enRetard: number;
    tauxRecouvrement: number;
    totalEncaisse: number;
  };
  formatPrice: (value: number) => string;
}

export const LeasingStats = ({ stats, formatPrice }: LeasingStatsProps) => {
  const items = [
    { label: "Total contrats", value: stats.total, icon: FileSignature, color: "var(--brand)" },
    { label: "Actifs", value: stats.actifs, icon: CheckCircle, color: "var(--success)" },
    { label: "En retard", value: stats.enRetard, icon: AlertCircle, color: "var(--danger)" },
    { label: "Taux recouvrement", value: `${Math.round(stats.tauxRecouvrement)}%`, icon: Percent, color: "var(--warning)" },
    { label: "Total encaissé", value: formatPrice(stats.totalEncaisse), icon: CreditCard, color: "var(--purple)" },
  ];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 12 }}>
      {items.map((item, index) => (
        <div key={index} style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: 12,
          padding: "14px 18px",
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}>
          <div style={{
            width: 40,
            height: 40,
            borderRadius: 10,
            background: `${item.color}18`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: item.color,
          }}>
            <item.icon size={18} />
          </div>
          <div>
            <p style={{ fontSize: 13, fontWeight: 700, color: "var(--text-1)", margin: 0 }}>{item.value}</p>
            <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>{item.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
};