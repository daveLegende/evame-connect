import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
export const VenteSummary = ({ montant, remise, modeAchat, modePaiement }) => {
    if (!montant || Number(montant) <= 0)
        return null;
    const getModeAchatLabel = (mode) => {
        return mode === "comptant" ? "💰 Comptant" : "📄 Leasing";
    };
    const getModePaiementLabel = (mode) => {
        const labels = {
            especes: "💵 Espèces",
            virement: "🏦 Virement",
            mobile_money: "📱 Mobile Money",
            cheque: "📝 Chèque",
        };
        return labels[mode] || mode;
    };
    return (_jsxs("div", { style: { background: "var(--bg)", borderRadius: 10, padding: "16px 20px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: 16 }, children: [_jsxs("div", { children: [_jsx("p", { style: { fontSize: 12, color: "var(--text-3)", margin: 0 }, children: "Total" }), _jsxs("p", { style: { fontSize: 20, fontWeight: 700, color: "var(--brand)", margin: 0 }, children: [Number(montant).toLocaleString(), " FCFA"] })] }), remise && Number(remise) > 0 && (_jsxs(_Fragment, { children: [_jsxs("div", { children: [_jsx("p", { style: { fontSize: 12, color: "var(--text-3)", margin: 0 }, children: "Remise" }), _jsxs("p", { style: { fontSize: 18, fontWeight: 600, color: "var(--success)", margin: 0 }, children: [remise, "%"] })] }), _jsxs("div", { children: [_jsx("p", { style: { fontSize: 12, color: "var(--text-3)", margin: 0 }, children: "Net" }), _jsxs("p", { style: { fontSize: 18, fontWeight: 700, color: "var(--brand)", margin: 0 }, children: [(Number(montant) * (1 - Number(remise) / 100)).toLocaleString(), " FCFA"] })] })] })), _jsxs("div", { children: [_jsx("p", { style: { fontSize: 12, color: "var(--text-3)", margin: 0 }, children: "Mode d'achat" }), _jsx("p", { style: { fontSize: 14, fontWeight: 600, color: "var(--text-1)", margin: 0 }, children: getModeAchatLabel(modeAchat) })] }), _jsxs("div", { children: [_jsx("p", { style: { fontSize: 12, color: "var(--text-3)", margin: 0 }, children: "Paiement" }), _jsx("p", { style: { fontSize: 14, fontWeight: 600, color: "var(--text-1)", margin: 0 }, children: getModePaiementLabel(modePaiement) })] })] }));
};
