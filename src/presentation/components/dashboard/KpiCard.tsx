// src/presentation/components/dashboard/KpiCard.tsx
import { TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight, CheckCircle, AlertTriangle, XCircle } from "lucide-react";

interface KpiCardProps {
  label: string;
  value: string | number;
  sub?: string;
  trend?: number;
  status?: "ok" | "warning" | "danger";
  icon: React.ReactNode;
  accent: string;
}

export const KpiCard = ({ label, value, sub, trend, status, icon, accent }: KpiCardProps) => {
  const isUp = trend !== undefined && trend >= 0;
  
  return (
    <div style={{
      background: "var(--surface)",
      border: "1px solid var(--border)",
      borderRadius: "var(--radius-xl, 16px)",
      padding: "20px 24px",
      display: "flex",
      flexDirection: "column",
      gap: 12,
      position: "relative",
      overflow: "hidden",
      minWidth: 0,
    }}>
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: 3,
        background: accent,
        borderRadius: "var(--radius-xl) var(--radius-xl) 0 0",
      }} />

      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
        <span style={{
          fontSize: 12,
          fontWeight: 600,
          color: "var(--text-3)",
          textTransform: "uppercase",
          letterSpacing: "0.07em",
        }}>
          {label}
        </span>
        <div style={{
          width: 36,
          height: 36,
          borderRadius: 10,
          background: `${accent}18`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: accent,
          flexShrink: 0,
        }}>
          {icon}
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "flex-end", gap: 10 }}>
        <span style={{
          fontSize: 28,
          fontWeight: 700,
          color: "var(--text-1)",
          lineHeight: 1,
          fontVariantNumeric: "tabular-nums",
        }}>
          {value}
        </span>
        {status && (
          <span style={{ marginBottom: 2 }}>
            {status === "ok" && <CheckCircle size={18} color="var(--success)" />}
            {status === "warning" && <AlertTriangle size={18} color="var(--warning)" />}
            {status === "danger" && <XCircle size={18} color="var(--danger)" />}
          </span>
        )}
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {sub && <span style={{ fontSize: 12, color: "var(--text-3)" }}>{sub}</span>}
        {trend !== undefined && (
          <span style={{
            display: "flex",
            alignItems: "center",
            gap: 3,
            fontSize: 12,
            fontWeight: 600,
            color: isUp ? "var(--success)" : "var(--danger)",
            marginLeft: "auto",
          }}>
            {isUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
            {Math.abs(trend)}% vs mois préc.
          </span>
        )}
      </div>
    </div>
  );
};