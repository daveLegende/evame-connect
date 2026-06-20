import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
import { StatusBadge } from "./CommercialBadges";
export const CommercialGrid = ({ commerciaux, onView, formatCurrency, getPerformanceColor, getPerformanceLabel, }) => {
    return (_jsx("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }, children: commerciaux.map((commercial) => (_jsxs("div", { style: {
                padding: 20,
                background: "var(--surface)",
                borderRadius: "var(--radius-md)",
                border: "1px solid var(--border)",
                transition: "all 0.2s ease",
                cursor: "pointer",
            }, onClick: () => onView(commercial), children: [_jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }, children: [_jsxs("div", { children: [_jsxs("div", { style: { fontSize: 14, fontWeight: 600, color: "var(--text-1)" }, children: [commercial.prenom, " ", commercial.nom] }), _jsx("div", { style: { fontSize: 11, color: "var(--text-3)" }, children: commercial.matricule })] }), _jsx(StatusBadge, { actif: commercial.actif })] }), _jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 12 }, children: [_jsxs("div", { style: { padding: 8, background: "var(--surface-2)", borderRadius: "var(--radius-sm)", textAlign: "center" }, children: [_jsx("div", { style: { fontSize: 16, fontWeight: 700, color: "var(--text-1)" }, children: commercial.performances?.ventes || 0 }), _jsx("div", { style: { fontSize: 10, color: "var(--text-3)" }, children: "Ventes" })] }), _jsxs("div", { style: { padding: 8, background: "var(--surface-2)", borderRadius: "var(--radius-sm)", textAlign: "center" }, children: [_jsx("div", { style: { fontSize: 16, fontWeight: 700, color: "var(--text-1)" }, children: formatCurrency(commercial.performances?.total || 0) }), _jsx("div", { style: { fontSize: 10, color: "var(--text-3)" }, children: "CA" })] })] }), _jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, paddingTop: 12, borderTop: "1px solid var(--border)" }, children: [_jsx("div", { style: { flex: 1, height: 4, borderRadius: 2, background: "var(--border)", overflow: "hidden" }, children: _jsx("div", { style: {
                                    width: `${Math.min(((commercial.performances?.total || 0) / (commercial.objectif?.annuel || 1)) * 100, 100)}%`,
                                    height: "100%",
                                    background: getPerformanceColor(commercial),
                                    borderRadius: 2,
                                    transition: "width 0.3s ease",
                                } }) }), _jsx("span", { style: { fontSize: 11, fontWeight: 500, color: getPerformanceColor(commercial) }, children: getPerformanceLabel(commercial) })] })] }, commercial.id))) }));
};
