// src/presentation/pages/dashboard/components/ChartTooltip.tsx
import { fmt } from "@/core/helpers/DashboardHelpers";

export const ChartTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  
  return (
    <div style={{
      background: "var(--surface)",
      border: "1px solid var(--border)",
      borderRadius: 10,
      padding: "10px 14px",
      fontSize: 13,
      boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
    }}>
      <p style={{ fontWeight: 600, marginBottom: 6, color: "var(--text-1)" }}>{label}</p>
      {payload.map((p: any) => (
        <p key={p.dataKey} style={{ color: p.color, margin: "2px 0" }}>
          {p.name} : <strong>
            {typeof p.value === "number" && p.dataKey === "ca"
              ? `${fmt(p.value)} FCFA`
              : p.value}
          </strong>
        </p>
      ))}
    </div>
  );
};