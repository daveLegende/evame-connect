// src/presentation/components/dashboard/KpiCard.tsx
import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Bike, 
  FileSignature, 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  ArrowUpRight, 
  ArrowDownRight 
} from 'lucide-react';
import { KPI } from '@/domain/models/Others';

interface KpiCardProps {
  kpi: KPI;
}

const iconMap: Record<string, React.ReactNode> = {
  TrendingUp: <TrendingUp size={18} />,
  Bike: <Bike size={18} />,
  FileSignature: <FileSignature size={18} />,
  AlertTriangle: <AlertTriangle size={18} />,
};

const statusIconMap = {
  ok: <CheckCircle size={18} color="var(--success)" />,
  warning: <AlertTriangle size={18} color="var(--warning)" />,
  danger: <XCircle size={18} color="var(--danger)" />,
};

export function KpiCard({ kpi }: KpiCardProps) {
  const isUp = kpi.trend !== undefined && kpi.trend >= 0;
  const icon = iconMap[kpi.icon as keyof typeof iconMap] || <FileSignature size={18} />;

  return (
    <div
      style={{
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
      }}
    >
      {/* Accent bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          background: kpi.accent,
          borderRadius: "var(--radius-xl) var(--radius-xl) 0 0",
        }}
      />

      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
        <span
          style={{
            fontSize: 12,
            fontWeight: 600,
            color: "var(--text-3)",
            textTransform: "uppercase",
            letterSpacing: "0.07em",
          }}
        >
          {kpi.label}
        </span>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            background: `${kpi.accent}18`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: kpi.accent,
            flexShrink: 0,
          }}
        >
          {icon}
        </div>
      </div>

      {/* Valeur */}
      <div style={{ display: "flex", alignItems: "flex-end", gap: 10 }}>
        <span
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: "var(--text-1)",
            lineHeight: 1,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {kpi.value}
        </span>

        {kpi.status && statusIconMap[kpi.status]}
      </div>

      {/* Footer */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {kpi.sub && (
          <span style={{ fontSize: 12, color: "var(--text-3)" }}>{kpi.sub}</span>
        )}
        {kpi.trend !== undefined && (
          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: 3,
              fontSize: 12,
              fontWeight: 600,
              color: isUp ? "var(--success)" : "var(--danger)",
              marginLeft: "auto",
            }}
          >
            {isUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
            {Math.abs(kpi.trend)}% vs mois préc.
          </span>
        )}
      </div>
    </div>
  );
}