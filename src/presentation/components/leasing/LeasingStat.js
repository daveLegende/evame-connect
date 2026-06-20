import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/presentation/pages/leasing/components/LeasingStats.tsx
import { FileSignature, CheckCircle, AlertCircle, Percent, CreditCard } from "lucide-react";
export const LeasingStats = ({ stats, formatPrice }) => {
    const items = [
        { label: "Total contrats", value: stats.total, icon: FileSignature, color: "var(--brand)" },
        { label: "Actifs", value: stats.actifs, icon: CheckCircle, color: "var(--success)" },
        { label: "En retard", value: stats.enRetard, icon: AlertCircle, color: "var(--danger)" },
        { label: "Taux recouvrement", value: `${Math.round(stats.tauxRecouvrement)}%`, icon: Percent, color: "var(--warning)" },
        { label: "Total encaissé", value: formatPrice(stats.totalEncaisse), icon: CreditCard, color: "var(--purple)" },
    ];
    return (_jsx("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 12 }, children: items.map((item, index) => (_jsxs("div", { style: {
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: 12,
                padding: "14px 18px",
                display: "flex",
                alignItems: "center",
                gap: 12,
            }, children: [_jsx("div", { style: {
                        width: 40,
                        height: 40,
                        borderRadius: 10,
                        background: `${item.color}18`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: item.color,
                    }, children: _jsx(item.icon, { size: 18 }) }), _jsxs("div", { children: [_jsx("p", { style: { fontSize: 18, fontWeight: 700, color: "var(--text-1)", margin: 0 }, children: item.value }), _jsx("p", { style: { fontSize: 11, color: "var(--text-3)", margin: 0 }, children: item.label })] })] }, index))) }));
};
