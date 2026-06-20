import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/presentation/pages/ventes/components/VenteStats.tsx
import { ShoppingCart, CheckCircle, Clock, FileSignature, DollarSign, TrendingUp, Banknote } from "lucide-react";
import { formatPrice } from "@/core/helpers/VenteHelpers";
// Helper pour formater les montants longs
const formatCompactPrice = (price) => {
    if (price >= 1000000)
        return `${(price / 1000000).toFixed(1)} M FCFA`;
    if (price >= 1000)
        return `${(price / 1000).toFixed(0)} k FCFA`;
    return formatPrice(price);
};
export const VenteStats = ({ stats }) => {
    const items = [
        { label: "Total ventes", value: stats.total, icon: _jsx(ShoppingCart, { size: 18 }), color: "var(--brand)" },
        { label: "Payées", value: stats.payees, icon: _jsx(CheckCircle, { size: 18 }), color: "var(--success)" },
        { label: "En attente", value: stats.enAttente, icon: _jsx(Clock, { size: 18 }), color: "var(--warning)" },
        { label: "En leasing", value: stats.enLeasing, icon: _jsx(FileSignature, { size: 18 }), color: "var(--brand)" },
        { label: "CA total", value: formatCompactPrice(stats.montantTotal), icon: _jsx(DollarSign, { size: 18 }), color: "var(--purple)" },
        { label: "Panier moyen", value: formatCompactPrice(stats.panierMoyen), icon: _jsx(TrendingUp, { size: 18 }), color: "var(--success)" },
        { label: "Comptant", value: stats.comptant, icon: _jsx(Banknote, { size: 18 }), color: "var(--success)" },
        { label: "Leasing", value: stats.leasing, icon: _jsx(FileSignature, { size: 18 }), color: "var(--brand)" },
    ];
    return (_jsx("div", { style: {
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
            gap: 12
        }, children: items.map((stat, index) => (_jsxs("div", { style: {
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: 12,
                padding: "12px 16px",
                display: "flex",
                alignItems: "center",
                gap: 10,
                minWidth: 0, // Permet au contenu de se réduire
                overflow: "hidden", // Cache le débordement
            }, children: [_jsx("div", { style: {
                        width: 36,
                        height: 36,
                        borderRadius: 8,
                        background: `${stat.color}18`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: stat.color,
                        flexShrink: 0, // Empêche l'icône de rétrécir
                    }, children: stat.icon }), _jsxs("div", { style: {
                        minWidth: 0, // Permet au texte de se réduire
                        overflow: "hidden", // Cache le débordement
                    }, children: [_jsx("p", { style: {
                                fontSize: 16,
                                fontWeight: 700,
                                color: "var(--text-1)",
                                margin: 0,
                                whiteSpace: "nowrap", // Empêche le texte de passer à la ligne
                                overflow: "hidden",
                                textOverflow: "ellipsis", // Ajoute "..." si le texte est trop long
                            }, children: stat.value }), _jsx("p", { style: {
                                fontSize: 10,
                                color: "var(--text-3)",
                                margin: 0,
                                whiteSpace: "nowrap",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                            }, children: stat.label })] })] }, index))) }));
};
