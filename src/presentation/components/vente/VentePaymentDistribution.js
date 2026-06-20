import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/presentation/pages/ventes/components/VentePaymentDistribution.tsx
import { CreditCard } from "lucide-react";
import { formatPrice } from "@/core/helpers/VenteHelpers";
import { ModePaiementBadge } from "./VenteBadges";
// Helper pour formater les montants longs
const formatCompactPrice = (price) => {
    if (price === 0)
        return "0 FCFA";
    if (price >= 1000000)
        return `${(price / 1000000).toFixed(1)}M FCFA`;
    if (price >= 1000)
        return `${(price / 1000).toFixed(0)}k FCFA`;
    return formatPrice(price);
};
export const VentePaymentDistribution = ({ paiements }) => {
    const hasPayments = Object.values(paiements).some(montant => montant > 0);
    if (!hasPayments) {
        return (_jsxs("div", { style: {
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: 12,
                padding: "16px 20px",
                textAlign: "center",
                color: "var(--text-3)",
            }, children: [_jsx(CreditCard, { size: 18, style: { marginRight: 8, verticalAlign: "middle" } }), "Aucun paiement enregistr\u00E9"] }));
    }
    return (_jsxs("div", { style: {
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: 12,
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: 12,
            padding: "16px 20px",
            alignItems: "center",
        }, children: [_jsxs("div", { style: {
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    gridColumn: "1 / -1", // Occupe toute la largeur sur la première ligne
                    borderBottom: "1px solid var(--border)",
                    paddingBottom: 12,
                    marginBottom: 4,
                }, children: [_jsx(CreditCard, { size: 18, color: "var(--text-3)" }), _jsx("span", { style: { fontSize: 13, fontWeight: 600, color: "var(--text-1)" }, children: "R\u00E9partition des paiements" })] }), Object.entries(paiements).map(([mode, montant]) => (_jsxs("div", { style: {
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "4px 0",
                }, children: [_jsx(ModePaiementBadge, { mode: mode }), _jsx("span", { style: {
                            fontSize: 13,
                            fontWeight: 600,
                            color: montant > 0 ? "var(--text-1)" : "var(--text-3)",
                            whiteSpace: "nowrap",
                        }, children: formatCompactPrice(montant) })] }, mode)))] }));
};
