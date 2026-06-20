import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { StatusBadge } from "./CommercialBadges";
import { X } from "lucide-react";
export const CommercialDetailModal = ({ commercial, onClose, formatCurrency, getPerformanceColor, }) => {
    if (!commercial)
        return null;
    return (_jsxs(_Fragment, { children: [_jsx("div", { style: {
                    position: "fixed",
                    inset: 0,
                    zIndex: 50,
                    background: "rgba(0,0,0,0.5)",
                    backdropFilter: "blur(4px)",
                }, onClick: onClose }), _jsxs("div", { style: {
                    position: "fixed",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    zIndex: 51,
                    background: "var(--surface)",
                    borderRadius: "var(--radius-lg)",
                    padding: 32,
                    width: "90%",
                    maxWidth: 600,
                    maxHeight: "90vh",
                    overflow: "auto",
                    boxShadow: "0 24px 64px rgba(0,0,0,0.2)",
                }, children: [_jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }, children: [_jsxs("div", { children: [_jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [_jsx("span", { style: { fontSize: 12, fontWeight: 500, color: "var(--text-3)" }, children: commercial.matricule }), _jsx(StatusBadge, { actif: commercial.actif })] }), _jsxs("h2", { style: { fontSize: 20, fontWeight: 700, color: "var(--text-1)", margin: "4px 0 0" }, children: [commercial.prenom, " ", commercial.nom] })] }), _jsx("button", { onClick: onClose, style: { padding: 8, border: "none", background: "none", cursor: "pointer", color: "var(--text-3)" }, children: _jsx(X, { size: 24 }) })] }), _jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }, children: [_jsxs("div", { style: { padding: 12, background: "var(--surface-2)", borderRadius: "var(--radius-sm)" }, children: [_jsx("div", { style: { fontSize: 11, color: "var(--text-3)" }, children: "Email" }), _jsx("div", { style: { fontSize: 13, fontWeight: 500, color: "var(--text-1)" }, children: commercial.email })] }), _jsxs("div", { style: { padding: 12, background: "var(--surface-2)", borderRadius: "var(--radius-sm)" }, children: [_jsx("div", { style: { fontSize: 11, color: "var(--text-3)" }, children: "T\u00E9l\u00E9phone" }), _jsx("div", { style: { fontSize: 13, fontWeight: 500, color: "var(--text-1)" }, children: commercial.telephone })] }), _jsxs("div", { style: { padding: 12, background: "var(--surface-2)", borderRadius: "var(--radius-sm)" }, children: [_jsx("div", { style: { fontSize: 11, color: "var(--text-3)" }, children: "Secteur" }), _jsx("div", { style: { fontSize: 13, fontWeight: 500, color: "var(--text-1)" }, children: commercial.secteur })] }), _jsxs("div", { style: { padding: 12, background: "var(--surface-2)", borderRadius: "var(--radius-sm)" }, children: [_jsx("div", { style: { fontSize: 11, color: "var(--text-3)" }, children: "Date d'embauche" }), _jsx("div", { style: { fontSize: 13, fontWeight: 500, color: "var(--text-1)" }, children: new Date(commercial.dateEmbauche).toLocaleDateString('fr-FR') })] })] }), _jsxs("div", { style: { padding: 16, background: "var(--surface-2)", borderRadius: "var(--radius-md)", marginBottom: 20 }, children: [_jsx("h4", { style: { fontSize: 13, fontWeight: 600, color: "var(--text-1)", margin: "0 0 12px" }, children: "Performances" }), _jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }, children: [_jsxs("div", { style: { textAlign: "center" }, children: [_jsx("div", { style: { fontSize: 18, fontWeight: 700, color: "var(--text-1)" }, children: commercial.performances?.ventes || 0 }), _jsx("div", { style: { fontSize: 11, color: "var(--text-3)" }, children: "Ventes" })] }), _jsxs("div", { style: { textAlign: "center" }, children: [_jsx("div", { style: { fontSize: 18, fontWeight: 700, color: "var(--text-1)" }, children: commercial.performances?.leasing || 0 }), _jsx("div", { style: { fontSize: 11, color: "var(--text-3)" }, children: "Leasing" })] }), _jsxs("div", { style: { textAlign: "center" }, children: [_jsx("div", { style: { fontSize: 18, fontWeight: 700, color: "var(--brand)" }, children: formatCurrency(commercial.performances?.total || 0) }), _jsx("div", { style: { fontSize: 11, color: "var(--text-3)" }, children: "CA total" })] })] })] }), _jsxs("div", { style: { padding: 16, background: "var(--surface-2)", borderRadius: "var(--radius-md)" }, children: [_jsx("h4", { style: { fontSize: 13, fontWeight: 600, color: "var(--text-1)", margin: "0 0 12px" }, children: "Objectif annuel" }), _jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }, children: [_jsx("span", { style: { fontSize: 12, color: "var(--text-3)" }, children: "Progression" }), _jsxs("span", { style: { fontSize: 13, fontWeight: 600, color: getPerformanceColor(commercial) }, children: [Math.round(((commercial.performances?.total || 0) / (commercial.objectif?.annuel || 1)) * 100), "%"] })] }), _jsx("div", { style: { width: "100%", height: 8, borderRadius: 4, background: "var(--border)", overflow: "hidden" }, children: _jsx("div", { style: {
                                        width: `${Math.min(((commercial.performances?.total || 0) / (commercial.objectif?.annuel || 1)) * 100, 100)}%`,
                                        height: "100%",
                                        background: getPerformanceColor(commercial),
                                        borderRadius: 4,
                                        transition: "width 0.3s ease",
                                    } }) }), _jsxs("div", { style: { display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 11, color: "var(--text-3)" }, children: [_jsx("span", { children: "0 FCFA" }), _jsx("span", { children: formatCurrency(commercial.objectif?.annuel || 0) })] })] }), _jsxs("div", { style: { display: "flex", gap: 8, marginTop: 20 }, children: [_jsx("button", { style: { flex: 1, padding: "10px 16px", borderRadius: "var(--radius-md)", border: "none", background: "var(--brand)", color: "white", fontSize: 13, fontWeight: 600, cursor: "pointer" }, children: "Modifier" }), _jsx("button", { onClick: onClose, style: { flex: 1, padding: "10px 16px", borderRadius: "var(--radius-md)", border: "1px solid var(--border)", background: "transparent", color: "var(--text-2)", fontSize: 13, fontWeight: 500, cursor: "pointer" }, children: "Fermer" })] })] })] }));
};
