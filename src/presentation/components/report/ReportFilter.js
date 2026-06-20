import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/presentation/pages/reporting/components/ReportFilter.tsx
import { Filter, FileText, BarChart3 } from "lucide-react";
export const ReportFilter = ({ selectedFilter, onFilterChange, viewMode, onViewModeChange }) => {
    const filters = ["all", "ventes", "clients", "leasing", "sav", "financier", "performance"];
    return (_jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20, flexWrap: "wrap", gap: 12 }, children: [_jsxs("div", { style: { display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }, children: [_jsxs("div", { style: { display: "flex", alignItems: "center", gap: 6, color: "var(--text-3)", fontSize: 12 }, children: [_jsx(Filter, { size: 16 }), " Filtrer par :"] }), filters.map((filter) => (_jsx("button", { onClick: () => onFilterChange(filter), style: {
                            padding: "4px 14px",
                            borderRadius: "20px",
                            border: `1px solid ${selectedFilter === filter ? "var(--brand)" : "var(--border)"}`,
                            background: selectedFilter === filter ? "var(--brand-light)" : "transparent",
                            color: selectedFilter === filter ? "var(--brand)" : "var(--text-2)",
                            fontSize: 11,
                            fontWeight: selectedFilter === filter ? 600 : 500,
                            cursor: "pointer",
                            transition: "all 0.2s ease",
                            textTransform: "capitalize",
                        }, children: filter === "all" ? "Tous" : filter }, filter)))] }), _jsxs("div", { style: { display: "flex", gap: 4 }, children: [_jsx("button", { onClick: () => onViewModeChange("list"), style: { padding: "6px 10px", borderRadius: "var(--radius-sm)", border: `1px solid ${viewMode === "list" ? "var(--brand)" : "var(--border)"}`, background: viewMode === "list" ? "var(--brand-light)" : "transparent", color: viewMode === "list" ? "var(--brand)" : "var(--text-3)", cursor: "pointer" }, children: _jsx(FileText, { size: 16 }) }), _jsx("button", { onClick: () => onViewModeChange("grid"), style: { padding: "6px 10px", borderRadius: "var(--radius-sm)", border: `1px solid ${viewMode === "grid" ? "var(--brand)" : "var(--border)"}`, background: viewMode === "grid" ? "var(--brand-light)" : "transparent", color: viewMode === "grid" ? "var(--brand)" : "var(--text-3)", cursor: "pointer" }, children: _jsx(BarChart3, { size: 16 }) })] })] }));
};
