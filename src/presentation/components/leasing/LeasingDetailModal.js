import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/presentation/pages/leasing/components/LeasingDetailModal.tsx
import { FrequencyBadge, formatPrice, ProgressBar, StatusBadge } from "@/core/helpers/helpers";
import { formatDate } from "@/core/utils/formatters";
import { Phone } from "lucide-react";
export const LeasingDetailModal = ({ contrat, onClose }) => {
    if (!contrat)
        return null;
    return (_jsx("div", { style: {
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            backdropFilter: "blur(4px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
            padding: 20,
        }, onClick: onClose, children: _jsxs("div", { style: {
                background: "var(--surface)",
                borderRadius: 16,
                padding: 32,
                maxWidth: 600,
                width: "100%",
                maxHeight: "80vh",
                overflow: "auto",
                position: "relative",
            }, onClick: (e) => e.stopPropagation(), children: [_jsx("button", { onClick: onClose, style: {
                        position: "absolute",
                        top: 16,
                        right: 16,
                        background: "none",
                        border: "none",
                        fontSize: 20,
                        color: "var(--text-3)",
                        cursor: "pointer",
                    }, children: "\u2715" }), _jsxs("div", { style: { marginBottom: 24 }, children: [_jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between" }, children: [_jsx("h2", { style: { fontSize: 20, fontWeight: 700, color: "var(--text-1)", margin: 0 }, children: "Contrat Leasing" }), _jsx(StatusBadge, { status: contrat.statut })] }), _jsx("p", { style: { fontSize: 13, color: "var(--text-3)", margin: "4px 0 0" }, children: formatDate(contrat.dateDebut) })] }), _jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 16 }, children: [_jsxs("div", { style: { background: "var(--bg)", borderRadius: 10, padding: "12px 16px" }, children: [_jsx("p", { style: { fontSize: 11, color: "var(--text-3)", margin: 0, fontWeight: 600, textTransform: "uppercase" }, children: "Client" }), _jsx("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 4 }, children: _jsxs("div", { children: [_jsx("p", { style: { fontSize: 15, fontWeight: 600, color: "var(--text-1)", margin: 0 }, children: contrat.clientNom }), _jsxs("p", { style: { fontSize: 12, color: "var(--text-3)", margin: 0 }, children: [_jsx(Phone, { size: 12, style: { marginRight: 4 } }), contrat.clientTel] })] }) })] }), _jsxs("div", { style: { background: "var(--bg)", borderRadius: 10, padding: "12px 16px" }, children: [_jsx("p", { style: { fontSize: 11, color: "var(--text-3)", margin: 0, fontWeight: 600, textTransform: "uppercase" }, children: "Moto" }), _jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 4 }, children: [_jsx("p", { style: { fontSize: 15, fontWeight: 600, color: "var(--text-1)", margin: 0 }, children: contrat.motoModele }), _jsx(FrequencyBadge, { frequency: contrat.frequence })] })] }), _jsx("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }, children: [
                                { label: "Total", value: formatPrice(contrat.montantTotal), color: "var(--text-1)" },
                                { label: "Payé", value: formatPrice(contrat.montantPaye), color: "var(--success)" },
                                { label: "Reste", value: formatPrice(contrat.resteAPayer), color: "var(--danger)" },
                            ].map((item) => (_jsxs("div", { style: { textAlign: "center", padding: "8px", background: "var(--bg)", borderRadius: 8 }, children: [_jsx("p", { style: { fontSize: 10, color: "var(--text-3)", margin: 0 }, children: item.label }), _jsx("p", { style: { fontSize: 16, fontWeight: 700, color: item.color, margin: 0 }, children: item.value })] }, item.label))) }), _jsxs("div", { children: [_jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--text-2)", marginBottom: 4 }, children: [_jsx("span", { children: "Progression" }), _jsxs("span", { children: [Math.round(contrat.progression), "%"] })] }), _jsx(ProgressBar, { value: contrat.montantPaye, max: contrat.montantTotal })] }), _jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }, children: [_jsxs("div", { children: [_jsx("p", { style: { fontSize: 11, color: "var(--text-3)", margin: 0 }, children: "D\u00E9but" }), _jsx("p", { style: { fontSize: 13, color: "var(--text-1)", margin: 0 }, children: formatDate(contrat.dateDebut) })] }), _jsxs("div", { children: [_jsx("p", { style: { fontSize: 11, color: "var(--text-3)", margin: 0 }, children: "Dur\u00E9e" }), _jsxs("p", { style: { fontSize: 13, color: "var(--text-1)", margin: 0 }, children: [contrat.dureeJours, " jours"] })] }), _jsxs("div", { children: [_jsx("p", { style: { fontSize: 11, color: "var(--text-3)", margin: 0 }, children: "Montant journalier" }), _jsx("p", { style: { fontSize: 13, color: "var(--text-1)", margin: 0 }, children: formatPrice(contrat.montantJournalier) })] }), _jsxs("div", { children: [_jsx("p", { style: { fontSize: 11, color: "var(--text-3)", margin: 0 }, children: "Dernier paiement" }), _jsx("p", { style: { fontSize: 13, color: "var(--text-1)", margin: 0 }, children: contrat.dernierPaiement ? formatDate(contrat.dernierPaiement) : "Aucun" })] })] }), contrat.observations && (_jsxs("div", { children: [_jsx("p", { style: { fontSize: 11, color: "var(--text-3)", margin: 0 }, children: "Observations" }), _jsx("p", { style: { fontSize: 13, color: "var(--text-1)", margin: "4px 0 0", background: "var(--bg)", padding: 8, borderRadius: 6 }, children: contrat.observations })] }))] })] }) }));
};
