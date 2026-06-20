import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/presentation/pages/leasing/components/LeasingFilters.tsx
import { Search, Filter, Download, X } from "lucide-react";
export const LeasingFilters = ({ searchQuery, setSearchQuery, filters, setFilters, showFilters, setShowFilters, clearFilters, isLoading, onRefresh, }) => {
    const filterCount = Object.values(filters).filter(Boolean).length;
    return (_jsxs("div", { style: {
            display: "flex",
            flexDirection: "column",
            gap: 12,
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: 12,
            padding: "16px 20px",
        }, children: [_jsxs("div", { style: { display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }, children: [_jsxs("div", { style: {
                            flex: 1,
                            minWidth: 200,
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                            background: "var(--bg)",
                            border: "1px solid var(--border)",
                            borderRadius: 8,
                            padding: "0 12px",
                        }, children: [_jsx(Search, { size: 18, color: "var(--text-3)" }), _jsx("input", { type: "text", placeholder: "Rechercher client, moto ou t\u00E9l\u00E9phone...", value: searchQuery, onChange: (e) => setSearchQuery(e.target.value), style: {
                                    flex: 1,
                                    border: "none",
                                    background: "transparent",
                                    padding: "8px 0",
                                    fontSize: 13,
                                    color: "var(--text-1)",
                                    outline: "none",
                                } }), searchQuery && (_jsx("button", { onClick: () => setSearchQuery(""), style: { background: "none", border: "none", color: "var(--text-3)", cursor: "pointer", padding: 4 }, children: _jsx(X, { size: 16 }) }))] }), _jsxs("button", { onClick: () => setShowFilters(!showFilters), style: {
                            display: "flex",
                            alignItems: "center",
                            gap: 6,
                            padding: "8px 16px",
                            background: showFilters ? "var(--brand-light)" : "var(--bg)",
                            border: "1px solid var(--border)",
                            borderRadius: 8,
                            fontSize: 13,
                            fontWeight: 500,
                            color: showFilters ? "var(--brand)" : "var(--text-2)",
                            cursor: "pointer",
                        }, children: [_jsx(Filter, { size: 16 }), "Filtres", filterCount > 0 && (_jsx("span", { style: {
                                    background: "var(--brand)",
                                    color: "white",
                                    borderRadius: "50%",
                                    width: 18,
                                    height: 18,
                                    fontSize: 10,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                }, children: filterCount }))] }), _jsxs("button", { onClick: onRefresh, style: {
                            display: "flex",
                            alignItems: "center",
                            gap: 6,
                            padding: "8px 16px",
                            background: "var(--bg)",
                            border: "1px solid var(--border)",
                            borderRadius: 8,
                            fontSize: 13,
                            fontWeight: 500,
                            color: "var(--text-2)",
                            cursor: "pointer",
                        }, children: [_jsx(Download, { size: 16 }), "Exporter"] })] }), showFilters && (_jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 12, paddingTop: 12, borderTop: "1px solid var(--border)" }, children: [_jsxs("select", { value: filters.statut, onChange: (e) => setFilters({ ...filters, statut: e.target.value }), style: { padding: "6px 12px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text-1)", fontSize: 12, minWidth: 120 }, children: [_jsx("option", { value: "", children: "Tous statuts" }), _jsx("option", { value: "actif", children: "Actif" }), _jsx("option", { value: "en_retard", children: "En retard" }), _jsx("option", { value: "termine", children: "Termin\u00E9" }), _jsx("option", { value: "resilie", children: "R\u00E9sili\u00E9" })] }), _jsxs("select", { value: filters.frequence, onChange: (e) => setFilters({ ...filters, frequence: e.target.value }), style: { padding: "6px 12px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text-1)", fontSize: 12, minWidth: 120 }, children: [_jsx("option", { value: "", children: "Toutes fr\u00E9quences" }), _jsx("option", { value: "journalier", children: "Journalier" }), _jsx("option", { value: "hebdomadaire", children: "Hebdomadaire" }), _jsx("option", { value: "mensuel", children: "Mensuel" })] }), _jsx("input", { type: "text", placeholder: "Nom client...", value: filters.client, onChange: (e) => setFilters({ ...filters, client: e.target.value }), style: { padding: "6px 12px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text-1)", fontSize: 12, minWidth: 120 } }), _jsx("input", { type: "text", placeholder: "Mod\u00E8le moto...", value: filters.moto, onChange: (e) => setFilters({ ...filters, moto: e.target.value }), style: { padding: "6px 12px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text-1)", fontSize: 12, minWidth: 120 } }), _jsxs("div", { style: { display: "flex", gap: 8, alignItems: "center" }, children: [_jsx("input", { type: "number", placeholder: "Montant min", value: filters.montantMin, onChange: (e) => setFilters({ ...filters, montantMin: e.target.value }), style: { padding: "6px 12px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text-1)", fontSize: 12, width: 100 } }), _jsx("span", { style: { color: "var(--text-3)" }, children: "\u00E0" }), _jsx("input", { type: "number", placeholder: "Montant max", value: filters.montantMax, onChange: (e) => setFilters({ ...filters, montantMax: e.target.value }), style: { padding: "6px 12px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text-1)", fontSize: 12, width: 100 } })] }), filterCount > 0 && (_jsx("button", { onClick: clearFilters, style: { padding: "6px 12px", borderRadius: 6, border: "none", background: "var(--danger-light)", color: "var(--danger)", fontSize: 12, fontWeight: 500, cursor: "pointer" }, children: "Effacer les filtres" }))] }))] }));
};
