// src/presentation/pages/profile/components/StatsCard.tsx
import { ReactNode } from "react";

interface StatsCardProps {
  icon: ReactNode;
  title: string;
  stats: { label: string; value: string | number; color?: string }[];
  columns?: 2 | 3 | 4;
}

export const StatsCard = ({ icon, title, stats, columns = 2 }: StatsCardProps) => {
  return (
    <div style={{ padding: 24, background: "var(--surface)", borderRadius: "var(--radius-md)", border: "1px solid var(--border)" }}>
      <h3 style={{ fontSize: 14, fontWeight: 600, color: "var(--text-1)", margin: "0 0 16px", display: "flex", alignItems: "center", gap: 8 }}>
        {icon} {title}
      </h3>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${columns}, 1fr)`, gap: 12 }}>
        {stats.map((stat, index) => (
          <div key={index} style={{ padding: 12, background: "var(--surface-2)", borderRadius: "var(--radius-sm)", textAlign: "center" }}>
            <div style={{ fontSize: 20, fontWeight: 700, color: stat.color || "var(--text-1)" }}>{stat.value}</div>
            <div style={{ fontSize: 11, color: "var(--text-3)" }}>{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};