import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/presentation/pages/dashboard/components/ChartTooltip.tsx
import { fmt } from "@/core/helpers/DashboardHelpers";
export const ChartTooltip = ({ active, payload, label }) => {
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
                            ? `${fmt(p.value)} FCFA`
                            : p.value })] }, p.dataKey)))] }));
};
