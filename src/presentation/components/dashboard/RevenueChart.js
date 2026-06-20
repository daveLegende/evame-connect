import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/presentation/components/dashboard/RevenueChart.tsx
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { fmtCA } from "@/core/helpers/DashboardHelpers";
const ChartTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length)
        return null;
    return (_jsxs("div", { style: {
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: 10,
            padding: "10px 14px",
            fontSize: 13,
            boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
        }, children: [_jsx("p", { style: { fontWeight: 600, marginBottom: 6, color: "var(--text-1)" }, children: label }), payload.map((p) => (_jsxs("p", { style: { color: p.color, margin: "2px 0" }, children: [p.name, " : ", _jsx("strong", { children: typeof p.value === "number" && p.dataKey === "ca"
                            ? `${p.value.toLocaleString()} FCFA`
                            : p.value })] }, p.dataKey)))] }));
};
export const RevenueChart = ({ data }) => {
    if (!data || data.length === 0) {
        return _jsx("div", { style: { textAlign: "center", padding: 40, color: "var(--text-3)" }, children: "Aucune donn\u00E9e mensuelle disponible" });
    }
    return (_jsx(ResponsiveContainer, { width: "100%", height: 220, children: _jsxs(AreaChart, { data: data, margin: { top: 4, right: 8, left: 0, bottom: 0 }, children: [_jsx("defs", { children: _jsxs("linearGradient", { id: "gradCA", x1: "0", y1: "0", x2: "0", y2: "1", children: [_jsx("stop", { offset: "5%", stopColor: "#4F6CF7", stopOpacity: 0.2 }), _jsx("stop", { offset: "95%", stopColor: "#4F6CF7", stopOpacity: 0 })] }) }), _jsx(CartesianGrid, { strokeDasharray: "3 3", stroke: "var(--border)" }), _jsx(XAxis, { dataKey: "mois", tick: { fontSize: 11, fill: "var(--text-3)" }, axisLine: false, tickLine: false }), _jsx(YAxis, { yAxisId: "ca", tickFormatter: (v) => fmtCA(v), tick: { fontSize: 11, fill: "var(--text-3)" }, axisLine: false, tickLine: false, width: 54 }), _jsx(YAxis, { yAxisId: "ventes", orientation: "right", tick: { fontSize: 11, fill: "var(--text-3)" }, axisLine: false, tickLine: false, width: 32 }), _jsx(Tooltip, { content: _jsx(ChartTooltip, {}) }), _jsx(Area, { yAxisId: "ca", type: "monotone", dataKey: "ca", name: "CA", stroke: "#4F6CF7", strokeWidth: 2, fill: "url(#gradCA)", dot: false, activeDot: { r: 5, fill: "#4F6CF7" } }), _jsx(Area, { yAxisId: "ventes", type: "monotone", dataKey: "ventes", name: "Ventes", stroke: "#10B981", strokeWidth: 2, fill: "none", dot: false, activeDot: { r: 5, fill: "#10B981" } })] }) }));
};
