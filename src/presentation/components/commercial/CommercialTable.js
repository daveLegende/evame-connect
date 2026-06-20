import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Eye, Edit, MoreVertical } from "lucide-react";
export const CommercialTable = ({ commerciaux, onView, formatCurrency, getPerformanceColor, getPerformanceLabel, }) => {
    if (commerciaux.length === 0) {
        return (_jsxs("div", { style: { padding: "40px 20px", textAlign: "center", color: "var(--text-3)" }, children: [_jsx(Users, { size: 48, style: { margin: "0 auto 12px", opacity: 0.5 } }), _jsx("p", { style: { fontSize: 14, fontWeight: 500, margin: 0 }, children: "Aucun commercial trouv\u00E9" }), _jsx("p", { style: { fontSize: 12, margin: "4px 0 0" }, children: "Ajustez vos filtres ou ajoutez un nouveau commercial" })] }));
    }
    return (_jsx("div", { style: { overflowX: "auto" }, children: _jsxs("table", { style: { width: "100%", borderCollapse: "collapse", tableLayout: "fixed" }, children: [_jsxs("colgroup", { children: [_jsx("col", { style: { width: 100 } }), _jsx("col", {}), _jsx("col", { style: { width: 130 } }), _jsx("col", { style: { width: 80 } }), _jsx("col", { style: { width: 130 } }), _jsx("col", { style: { width: 160 } }), _jsx("col", { style: { width: 110 } })] }), _jsx("thead", { children: _jsxs("tr", { style: { background: "var(--surface-2)", borderBottom: "1px solid var(--border)" }, children: [_jsx("th", { style: thStyle, children: "Matricule" }), _jsx("th", { style: thStyle, children: "Nom" }), _jsx("th", { style: thStyle, children: "Secteur" }), _jsx("th", { style: { ...thStyle, textAlign: "center" }, children: "Ventes" }), _jsx("th", { style: { ...thStyle, textAlign: "right" }, children: "CA" }), _jsx("th", { style: { ...thStyle, textAlign: "center" }, children: "Performance" }), _jsx("th", { style: { ...thStyle, textAlign: "right" }, children: "Actions" })] }) }), _jsx("tbody", { children: commerciaux.map((commercial, index) => {
                        const perfColor = getPerformanceColor(commercial);
                        return (_jsxs("tr", { style: {
                                borderBottom: index < commerciaux.length - 1 ? "1px solid var(--border)" : "none",
                                cursor: "pointer",
                                transition: "background 0.2s ease",
                            }, onMouseEnter: (e) => (e.currentTarget.style.background = "var(--surface-2)"), onMouseLeave: (e) => (e.currentTarget.style.background = "transparent"), onClick: () => onView(commercial), children: [_jsx("td", { style: tdStyle, children: _jsx("span", { style: { fontSize: 12, fontWeight: 500, color: "var(--text-2)", fontVariantNumeric: "tabular-nums" }, children: commercial.matricule }) }), _jsxs("td", { style: tdStyle, children: [_jsxs("div", { style: { fontSize: 13, fontWeight: 600, color: "var(--text-1)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: [commercial.prenom, " ", commercial.nom] }), _jsx("div", { style: { fontSize: 11, color: "var(--text-3)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: commercial.email })] }), _jsx("td", { style: { ...tdStyle, fontSize: 12, color: "var(--text-2)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: commercial.secteur }), _jsx("td", { style: { ...tdStyle, textAlign: "center", fontSize: 12, fontWeight: 600, color: "var(--text-1)" }, children: commercial.performances?.ventes || 0 }), _jsx("td", { style: { ...tdStyle, textAlign: "right", fontSize: 12, fontWeight: 600, color: "var(--text-1)", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }, children: formatCurrency(commercial.performances?.total || 0) }), _jsx("td", { style: tdStyle, children: _jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, justifyContent: "center" }, children: [_jsx("div", { style: { width: 50, height: 4, borderRadius: 2, background: "var(--border)", overflow: "hidden", flexShrink: 0 }, children: _jsx("div", { style: {
                                                        width: `${Math.min(((commercial.performances?.total || 0) / (commercial.objectif?.annuel || 1)) * 100, 100)}%`,
                                                        height: "100%",
                                                        background: perfColor,
                                                        borderRadius: 2,
                                                    } }) }), _jsx("span", { style: { fontSize: 10, fontWeight: 500, color: perfColor, whiteSpace: "nowrap" }, children: getPerformanceLabel(commercial) })] }) }), _jsx("td", { style: { ...tdStyle, textAlign: "right" }, children: _jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 2 }, children: [_jsx("button", { onClick: (e) => { e.stopPropagation(); onView(commercial); }, style: actionBtnStyle, title: "Voir les d\u00E9tails", children: _jsx(Eye, { size: 16 }) }), _jsx("button", { onClick: (e) => e.stopPropagation(), style: actionBtnStyle, title: "Modifier", children: _jsx(Edit, { size: 16 }) }), _jsx("button", { onClick: (e) => e.stopPropagation(), style: actionBtnStyle, title: "Plus d'options", children: _jsx(MoreVertical, { size: 16 }) })] }) })] }, commercial.id));
                    }) })] }) }));
};
// Styles
const thStyle = {
    padding: "12px 16px",
    textAlign: "left",
    fontSize: 11,
    fontWeight: 600,
    color: "var(--text-3)",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
};
const tdStyle = {
    padding: "14px 16px",
    verticalAlign: "middle",
    overflow: "hidden",
};
const actionBtnStyle = {
    padding: 6,
    border: "none",
    background: "none",
    cursor: "pointer",
    color: "var(--text-3)",
    borderRadius: "var(--radius-sm)",
    transition: "all 0.2s ease",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
};
// Import manquant
import { Users } from "lucide-react";
