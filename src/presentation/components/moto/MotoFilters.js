import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export const MotoFilters = ({ filters, setFilters, onClear }) => {
    const hasFilters = filters.category || filters.disponible || filters.prixMin || filters.prixMax || filters.marque;
    return (_jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 12, paddingTop: 12, borderTop: "1px solid var(--border)" }, children: [_jsxs("select", { value: filters.category, onChange: (e) => setFilters({ ...filters, category: e.target.value }), style: {
                    padding: "6px 12px",
                    borderRadius: 6,
                    border: "1px solid var(--border)",
                    background: "var(--bg)",
                    color: "var(--text-1)",
                    fontSize: 12,
                    outline: "none",
                    minWidth: 120,
                }, children: [_jsx("option", { value: "", children: "Toutes cat\u00E9gories" }), _jsx("option", { value: "city", children: "City" }), _jsx("option", { value: "sport", children: "Sport" }), _jsx("option", { value: "cargo", children: "Cargo" }), _jsx("option", { value: "agri", children: "Agri" }), _jsx("option", { value: "elite", children: "Elite" }), _jsx("option", { value: "eco", children: "Eco" })] }), _jsxs("select", { value: filters.disponible, onChange: (e) => setFilters({ ...filters, disponible: e.target.value }), style: {
                    padding: "6px 12px",
                    borderRadius: 6,
                    border: "1px solid var(--border)",
                    background: "var(--bg)",
                    color: "var(--text-1)",
                    fontSize: 12,
                    outline: "none",
                    minWidth: 120,
                }, children: [_jsx("option", { value: "", children: "Tous statuts" }), _jsx("option", { value: "true", children: "Disponible" }), _jsx("option", { value: "false", children: "Indisponible" })] }), _jsx("input", { type: "text", placeholder: "Marque...", value: filters.marque, onChange: (e) => setFilters({ ...filters, marque: e.target.value }), style: {
                    padding: "6px 12px",
                    borderRadius: 6,
                    border: "1px solid var(--border)",
                    background: "var(--bg)",
                    color: "var(--text-1)",
                    fontSize: 12,
                    outline: "none",
                    minWidth: 120,
                } }), _jsxs("div", { style: { display: "flex", gap: 8, alignItems: "center" }, children: [_jsx("input", { type: "number", placeholder: "Prix min", value: filters.prixMin, onChange: (e) => setFilters({ ...filters, prixMin: e.target.value }), style: {
                            padding: "6px 12px",
                            borderRadius: 6,
                            border: "1px solid var(--border)",
                            background: "var(--bg)",
                            color: "var(--text-1)",
                            fontSize: 12,
                            outline: "none",
                            width: 100,
                        } }), _jsx("span", { style: { color: "var(--text-3)" }, children: "\u00E0" }), _jsx("input", { type: "number", placeholder: "Prix max", value: filters.prixMax, onChange: (e) => setFilters({ ...filters, prixMax: e.target.value }), style: {
                            padding: "6px 12px",
                            borderRadius: 6,
                            border: "1px solid var(--border)",
                            background: "var(--bg)",
                            color: "var(--text-1)",
                            fontSize: 12,
                            outline: "none",
                            width: 100,
                        } })] }), hasFilters && (_jsx("button", { onClick: onClear, style: {
                    padding: "6px 12px",
                    borderRadius: 6,
                    border: "none",
                    background: "var(--danger-light)",
                    color: "var(--danger)",
                    fontSize: 12,
                    fontWeight: 500,
                    cursor: "pointer",
                }, children: "Effacer les filtres" }))] }));
};
