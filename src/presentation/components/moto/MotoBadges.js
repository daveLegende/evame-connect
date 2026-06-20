import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/presentation/pages/motos/components/MotoBadges.tsx
import { XCircle, CheckCircle, AlertTriangle } from "lucide-react";
export const StatusBadge = ({ disponible, stock }) => {
    if (!disponible || stock === 0) {
        return (_jsxs("span", { style: {
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
                padding: "4px 12px",
                borderRadius: 20,
                fontSize: 11,
                fontWeight: 600,
                background: "var(--danger-light)",
                color: "var(--danger)",
            }, children: [_jsx(XCircle, { size: 12 }), "Indisponible"] }));
    }
    if (stock <= 3) {
        return (_jsxs("span", { style: {
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
                padding: "4px 12px",
                borderRadius: 20,
                fontSize: 11,
                fontWeight: 600,
                background: "var(--warning-light)",
                color: "var(--warning)",
            }, children: [_jsx(AlertTriangle, { size: 12 }), "Stock faible (", stock, ")"] }));
    }
    return (_jsxs("span", { style: {
            display: "inline-flex",
            alignItems: "center",
            gap: 4,
            padding: "4px 12px",
            borderRadius: 20,
            fontSize: 11,
            fontWeight: 600,
            background: "var(--success-light)",
            color: "var(--success)",
        }, children: [_jsx(CheckCircle, { size: 12 }), "Disponible (", stock, ")"] }));
};
export const CategoryBadge = ({ category }) => {
    const colors = {
        city: { bg: "var(--brand-light)", color: "var(--brand)", label: "City" },
        sport: { bg: "#FEE2E2", color: "#DC2626", label: "Sport" },
        cargo: { bg: "#FEF3C7", color: "#D97706", label: "Cargo" },
        agri: { bg: "#D1FAE5", color: "#059669", label: "Agri" },
        elite: { bg: "#EDE9FE", color: "#7C3AED", label: "Elite" },
        eco: { bg: "#D1FAE5", color: "#059669", label: "Eco" },
    };
    const style = category ? colors[category] : colors.city;
    return (_jsx("span", { style: {
            display: "inline-flex",
            padding: "2px 10px",
            borderRadius: 12,
            fontSize: 10,
            fontWeight: 600,
            background: style.bg,
            color: style.color,
        }, children: style.label }));
};
