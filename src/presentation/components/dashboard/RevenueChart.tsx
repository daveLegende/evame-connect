// src/presentation/components/dashboard/RevenueChart.tsx
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { fmtCA } from "@/core/helpers/DashboardHelpers";

interface ChartTooltipProps {
  active?: boolean;
  payload?: any[];
  label?: string;
}

const ChartTooltip = ({ active, payload, label }: ChartTooltipProps) => {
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
              ? `${p.value.toLocaleString()} FCFA`
              : p.value}
          </strong>
        </p>
      ))}
    </div>
  );
};

interface RevenueChartProps {
  data: any[];
}

export const RevenueChart = ({ data }: RevenueChartProps) => {
  if (!data || data.length === 0) {
    return <div style={{ textAlign: "center", padding: 40, color: "var(--text-3)" }}>Aucune donnée mensuelle disponible</div>;
  }

  return (
    <ResponsiveContainer width="100%" height={220}>
      <AreaChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="gradCA" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#4F6CF7" stopOpacity={0.2} />
            <stop offset="95%" stopColor="#4F6CF7" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
        <XAxis dataKey="mois" tick={{ fontSize: 11, fill: "var(--text-3)" }} axisLine={false} tickLine={false} />
        <YAxis
          yAxisId="ca"
          tickFormatter={(v) => fmtCA(v)}
          tick={{ fontSize: 11, fill: "var(--text-3)" }}
          axisLine={false}
          tickLine={false}
          width={54}
        />
        <YAxis
          yAxisId="ventes"
          orientation="right"
          tick={{ fontSize: 11, fill: "var(--text-3)" }}
          axisLine={false}
          tickLine={false}
          width={32}
        />
        <Tooltip content={<ChartTooltip />} />
        <Area
          yAxisId="ca"
          type="monotone"
          dataKey="ca"
          name="CA"
          stroke="#4F6CF7"
          strokeWidth={2}
          fill="url(#gradCA)"
          dot={false}
          activeDot={{ r: 5, fill: "#4F6CF7" }}
        />
        <Area
          yAxisId="ventes"
          type="monotone"
          dataKey="ventes"
          name="Ventes"
          stroke="#10B981"
          strokeWidth={2}
          fill="none"
          dot={false}
          activeDot={{ r: 5, fill: "#10B981" }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
};