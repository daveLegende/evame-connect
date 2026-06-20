import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/presentation/components/dashboard/KpiCard.tsx
import { ArrowUpRight, ArrowDownRight, CheckCircle, AlertTriangle, XCircle } from "lucide-react";
export const KpiCard = ({ label, value, sub, trend, status, icon, accent }) => {
    const isUp = trend !== undefined && trend >= 0;
    return (_jsxs("div", { style: {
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
        }, children: [_jsx("div", { style: {
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 3,
                    background: accent,
                    borderRadius: "var(--radius-xl) var(--radius-xl) 0 0",
                } }), _jsxs("div", { style: { display: "flex", alignItems: "flex-start", justifyContent: "space-between" }, children: [_jsx("span", { style: {
                            fontSize: 12,
                            fontWeight: 600,
                            color: "var(--text-3)",
                            textTransform: "uppercase",
                            letterSpacing: "0.07em",
                        }, children: label }), _jsx("div", { style: {
                            width: 36,
                            height: 36,
                            borderRadius: 10,
                            background: `${accent}18`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: accent,
                            flexShrink: 0,
                        }, children: icon })] }), _jsxs("div", { style: { display: "flex", alignItems: "flex-end", gap: 10 }, children: [_jsx("span", { style: {
                            fontSize: 28,
                            fontWeight: 700,
                            color: "var(--text-1)",
                            lineHeight: 1,
                            fontVariantNumeric: "tabular-nums",
                        }, children: value }), status && (_jsxs("span", { style: { marginBottom: 2 }, children: [status === "ok" && _jsx(CheckCircle, { size: 18, color: "var(--success)" }), status === "warning" && _jsx(AlertTriangle, { size: 18, color: "var(--warning)" }), status === "danger" && _jsx(XCircle, { size: 18, color: "var(--danger)" })] }))] }), _jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between" }, children: [sub && _jsx("span", { style: { fontSize: 12, color: "var(--text-3)" }, children: sub }), trend !== undefined && (_jsxs("span", { style: {
                            display: "flex",
                            alignItems: "center",
                            gap: 3,
                            fontSize: 12,
                            fontWeight: 600,
                            color: isUp ? "var(--success)" : "var(--danger)",
                            marginLeft: "auto",
                        }, children: [isUp ? _jsx(ArrowUpRight, { size: 14 }) : _jsx(ArrowDownRight, { size: 14 }), Math.abs(trend), "% vs mois pr\u00E9c."] }))] })] }));
};
