// src/presentation/components/ui/StatsCards.tsx
import { ReactNode } from "react";

interface StatItem {
  label: string;
  value: string | number;
  icon: ReactNode;
  color: string;
}

interface StatsCardsProps {
  stats: StatItem[];
}

export const StatsCards = ({ stats }: StatsCardsProps) => {
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
      gap: 12,
    }}>
      {stats.map((stat, index) => (
        <div
          key={index}
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: 12,
            padding: "14px 18px",
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 10,
              background: `${stat.color}18`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: stat.color,
            }}
          >
            {stat.icon}
          </div>
          <div>
            <p style={{ fontSize: 18, fontWeight: 700, color: "var(--text-1)", margin: 0 }}>
              {stat.value}
            </p>
            <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>{stat.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
};