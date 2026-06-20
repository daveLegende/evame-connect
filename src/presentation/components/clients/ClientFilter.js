import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export const ClientFilters = ({ filters, setFilters, onClear }) => {
    const hasFilters = filters.type || filters.status || filters.ville;
    return (_jsxs("div", { style: {
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
            paddingTop: 12,
            borderTop: "1px solid var(--border)",
        }, children: [_jsxs("select", { value: filters.type, onChange: (e) => setFilters({ ...filters, type: e.target.value }), style: {
                    padding: "6px 12px",
                    borderRadius: 6,
                    border: "1px solid var(--border)",
                    background: "var(--bg)",
                    color: "var(--text-1)",
                    fontSize: 12,
                    outline: "none",
                }, children: [_jsx("option", { value: "", children: "Tous les types" }), _jsx("option", { value: "particulier", children: "Particulier" }), _jsx("option", { value: "entreprise", children: "Entreprise" })] }), _jsxs("select", { value: filters.status, onChange: (e) => setFilters({ ...filters, status: e.target.value }), style: {
                    padding: "6px 12px",
                    borderRadius: 6,
                    border: "1px solid var(--border)",
                    background: "var(--bg)",
                    color: "var(--text-1)",
                    fontSize: 12,
                    outline: "none",
                }, children: [_jsx("option", { value: "", children: "Tous les statuts" }), _jsx("option", { value: "actif", children: "Actif" }), _jsx("option", { value: "inactif", children: "Inactif" })] }), _jsx("input", { type: "text", placeholder: "Filtrer par ville...", value: filters.ville, onChange: (e) => setFilters({ ...filters, ville: e.target.value }), style: {
                    padding: "6px 12px",
                    borderRadius: 6,
                    border: "1px solid var(--border)",
                    background: "var(--bg)",
                    color: "var(--text-1)",
                    fontSize: 12,
                    outline: "none",
                    minWidth: 150,
                } }), hasFilters && (_jsx("button", { onClick: onClear, style: {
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
