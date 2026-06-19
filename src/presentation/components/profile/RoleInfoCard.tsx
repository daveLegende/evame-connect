// src/presentation/pages/profile/components/RoleInfoCard.tsx
import { ReactNode } from "react";

interface RoleInfoCardProps {
  icon: ReactNode;
  title: string;
  data: { label: string; value: string | number }[];
}

export const RoleInfoCard = ({ icon, title, data }: RoleInfoCardProps) => {
  return (
    <div style={{ padding: 24, background: "var(--surface)", borderRadius: "var(--radius-md)", border: "1px solid var(--border)" }}>
      <h3 style={{ fontSize: 14, fontWeight: 600, color: "var(--text-1)", margin: "0 0 16px", display: "flex", alignItems: "center", gap: 8 }}>
        {icon} {title}
      </h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {data.map((item, index) => (
          <div key={index} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: index < data.length - 1 ? "1px solid var(--border)" : "none" }}>
            <span style={{ fontSize: 12, color: "var(--text-3)" }}>{item.label}</span>
            <span style={{ fontSize: 13, fontWeight: 500, color: "var(--text-1)" }}>{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};