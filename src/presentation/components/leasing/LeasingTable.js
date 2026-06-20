import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { StatusBadge, FrequencyBadge, formatPrice, formatDate, getDaysRemaining } from "@/core/helpers/helpers";
import { Eye, Edit, Receipt } from "lucide-react";
// Composant ProgressBar avec pourcentage affiché
const ProgressBar = ({ value, max }) => {
    const percentage = Math.min((value / max) * 100, 100);
    const color = percentage >= 80 ? "var(--success)" : percentage >= 50 ? "var(--warning)" : "var(--brand)";
    return (_jsxs("div", {
        style: { display: "flex", flexDirection: "column", alignItems: "center", gap: 4, width: "100%" }, children: [_jsx("div", {
            style: {
                width: "100%",
                height: 6,
                borderRadius: 3,
                background: "var(--bg)",
                overflow: "hidden",
                position: "relative",
            }, children: _jsx("div", {
                style: {
                    width: `${percentage}%`,
                    height: "100%",
                    background: color,
                    borderRadius: 3,
                    transition: "width 0.3s ease",
                }
            })
        }), _jsxs("span", {
            style: {
                fontSize: 11,
                fontWeight: 600,
                color: color,
                fontVariantNumeric: "tabular-nums",
            }, children: [Math.round(percentage), "%"]
        })]
    }));
};
export const LeasingTable = ({ contrats, onView }) => {
    if (contrats.length === 0) {
        return (_jsxs("div", { style: { padding: "48px 16px", textAlign: "center", color: "var(--text-3)" }, children: [_jsx("div", { style: { fontSize: 40, marginBottom: 8 }, children: "\uD83D\uDCC4" }), _jsx("p", { style: { fontSize: 14, margin: 0 }, children: "Aucun contrat leasing trouv\u00E9" })] }));
    }
    return (_jsx("div", {
        style: { overflowX: "auto" }, children: _jsxs("table", {
            style: { width: "100%", borderCollapse: "collapse", fontSize: 13 }, children: [_jsx("thead", { children: _jsxs("tr", { style: { background: "var(--bg)", borderBottom: "1px solid var(--border)" }, children: [_jsx("th", { style: { padding: "12px 16px", textAlign: "left", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", minWidth: 140 }, children: "Client / Moto" }), _jsx("th", { style: { padding: "12px 16px", textAlign: "left", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }, children: "P\u00E9riode" }), _jsx("th", { style: { padding: "12px 16px", textAlign: "right", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }, children: "Montant" }), _jsx("th", { style: { padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", minWidth: 100 }, children: "Progression" }), _jsx("th", { style: { padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }, children: "Fr\u00E9quence" }), _jsx("th", { style: { padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }, children: "Statut" }), _jsx("th", { style: { padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase" }, children: "Actions" })] }) }), _jsx("tbody", {
                children: contrats.map((contrat, index) => {
                    const daysRemaining = getDaysRemaining(contrat);
                    const isNearEnd = daysRemaining <= 7 && daysRemaining > 0;
                    const isOverdue = daysRemaining < 0;
                    return (_jsxs("tr", {
                        style: {
                            borderBottom: index < contrats.length - 1 ? "1px solid var(--border)" : "none",
                            background: isOverdue ? "var(--danger-light)" : isNearEnd ? "var(--warning-light)" : "transparent",
                        }, children: [_jsx("td", { style: { padding: "12px 16px" }, children: _jsxs("div", { children: [_jsx("div", { style: { fontWeight: 600, color: "var(--text-1)" }, children: contrat.clientNom }), _jsx("div", { style: { fontSize: 11, color: "var(--text-3)" }, children: contrat.motoModele }), _jsx("div", { style: { fontSize: 11, color: "var(--text-3)" }, children: contrat.clientTel })] }) }), _jsx("td", { style: { padding: "12px 16px" }, children: _jsxs("div", { style: { fontSize: 12, color: "var(--text-1)" }, children: [_jsxs("div", { children: ["D\u00E9but: ", formatDate(contrat.dateDebut)] }), _jsxs("div", { style: { fontSize: 11, color: "var(--text-3)" }, children: [contrat.dureeJours, " jours"] }), contrat.statut === 'actif' && (_jsx("div", { style: { fontSize: 10, fontWeight: 600, color: isOverdue ? "var(--danger)" : isNearEnd ? "var(--warning)" : "var(--success)" }, children: isOverdue ? `⚠️ ${Math.abs(daysRemaining)}j dépassé` : isNearEnd ? `⏳ ${daysRemaining}j restants` : `✅ ${daysRemaining}j restants` }))] }) }), _jsxs("td", { style: { padding: "12px 16px", textAlign: "right" }, children: [_jsx("div", { style: { fontWeight: 700, color: "var(--text-1)" }, children: formatPrice(contrat.montantTotal) }), _jsxs("div", { style: { fontSize: 11, color: "var(--text-3)" }, children: ["Pay\u00E9: ", formatPrice(contrat.montantPaye)] }), _jsxs("div", { style: { fontSize: 11, color: "var(--danger)", fontWeight: 500 }, children: ["Reste: ", formatPrice(contrat.resteAPayer)] })] }), _jsx("td", { style: { padding: "12px 16px", textAlign: "center" }, children: _jsx(ProgressBar, { value: contrat.montantPaye, max: contrat.montantTotal }) }), _jsx("td", { style: { padding: "12px 16px", textAlign: "center" }, children: _jsx(FrequencyBadge, { frequency: contrat.frequence }) }), _jsx("td", { style: { padding: "12px 16px", textAlign: "center" }, children: _jsx(StatusBadge, { status: contrat.statut }) }), _jsx("td", { style: { padding: "12px 16px", textAlign: "center" }, children: _jsxs("div", { style: { display: "flex", gap: 4, justifyContent: "center" }, children: [_jsx("button", { onClick: () => onView(contrat), style: { padding: 6, borderRadius: 6, border: "none", background: "transparent", color: "var(--text-3)", cursor: "pointer" }, children: _jsx(Eye, { size: 16 }) }), _jsx("button", { style: { padding: 6, borderRadius: 6, border: "none", background: "transparent", color: "var(--text-3)", cursor: "pointer" }, children: _jsx(Edit, { size: 16 }) }), _jsx("button", { style: { padding: 6, borderRadius: 6, border: "none", background: "transparent", color: "var(--text-3)", cursor: "pointer" }, children: _jsx(Receipt, { size: 16 }) })] }) })]
                    }, contrat.id));
                })
            })]
        })
    }));
};
