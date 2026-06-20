import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
// src/presentation/pages/commerciaux/CommerciauxPage.tsx (version finale refactorisée)
import { useEffect, useState, useMemo } from "react";
import { Users, UserCheck, UserX, Building2, Download, UserPlus, Grid } from "lucide-react";
import { useCommercialStore } from "@/presentation/stores/commerciauxStore";
import { LoadingPage } from "@/presentation/components/ui/LoadingPage";
import { ErrorPage } from "@/presentation/components/ui/ErrorPage";
import { PageHeader } from "@/presentation/components/ui/PageHeader";
import { calculateCommercialStats, filterCommercials, sortCommercials, getPerformanceColor, getPerformanceLabel, formatCurrency, } from "@/core/helpers/CommercialHelpers";
import { StatsCards } from "@/presentation/components/clients";
import { CommercialFilters, CommercialTable, CommercialGrid, CommercialDetailModal } from "@/presentation/components/commercial";
import { SearchBar } from "@/presentation/components/ui/SearchBar";
export const CommerciauxPage = () => {
    const { commercials, isLoading, error, fetchCommercials } = useCommercialStore();
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCommercial, setSelectedCommercial] = useState(null);
    const [filterStatus, setFilterStatus] = useState("all");
    const [viewMode, setViewMode] = useState("list");
    const [sortBy, setSortBy] = useState("nom");
    useEffect(() => { fetchCommercials(); }, []);
    const stats = useMemo(() => calculateCommercialStats(commercials), [commercials]);
    const filteredData = useMemo(() => {
        const filtered = filterCommercials(commercials, searchTerm, filterStatus);
        return sortCommercials(filtered, sortBy);
    }, [commercials, searchTerm, filterStatus, sortBy]);
    if (isLoading && commercials.length === 0)
        return _jsx(LoadingPage, { message: "Chargement des commerciaux..." });
    if (error)
        return _jsx(ErrorPage, { error: error, onRetry: fetchCommercials });
    return (_jsxs("div", { style: { maxWidth: 1400, margin: "0 auto", padding: "24px 28px", display: "flex", flexDirection: "column", gap: 24 }, children: [_jsx(PageHeader, { title: "Commerciaux", subtitle: "G\u00E9rez l'\u00E9quipe commerciale et suivez leurs performances", onRefresh: fetchCommercials, isLoading: isLoading, actions: _jsxs(_Fragment, { children: [_jsxs("button", { style: { display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", borderRadius: "var(--radius-md)", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-2)", fontSize: 12, cursor: "pointer" }, children: [_jsx(Download, { size: 16 }), " Exporter"] }), _jsxs("button", { style: { display: "flex", alignItems: "center", gap: 8, padding: "8px 20px", borderRadius: "var(--radius-md)", border: "none", background: "var(--brand)", color: "white", fontSize: 13, fontWeight: 600, cursor: "pointer" }, children: [_jsx(UserPlus, { size: 18 }), " Ajouter"] })] }) }), _jsx(StatsCards, { stats: [
                    { label: "Total commerciaux", value: stats.total, icon: _jsx(Users, { size: 18 }), color: "var(--brand)" },
                    { label: "Actifs", value: stats.actifs, icon: _jsx(UserCheck, { size: 18 }), color: "var(--success)" },
                    { label: "Inactifs", value: stats.inactifs, icon: _jsx(UserX, { size: 18 }), color: "var(--danger)" },
                    { label: "CA total", value: formatCurrency(stats.caTotal), icon: _jsx(Building2, { size: 18 }), color: "var(--warning)" },
                ] }), _jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 12, background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: "16px 20px" }, children: [_jsxs("div", { style: { display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }, children: [_jsx(SearchBar, { value: searchTerm, onChange: setSearchTerm, placeholder: "Rechercher un commercial..." }), _jsxs("div", { style: { display: "flex", gap: 8 }, children: [_jsx("button", { onClick: () => setViewMode("list"), style: { padding: "6px 10px", borderRadius: "var(--radius-sm)", border: `1px solid ${viewMode === "list" ? "var(--brand)" : "var(--border)"}`, background: viewMode === "list" ? "var(--brand-light)" : "transparent", color: viewMode === "list" ? "var(--brand)" : "var(--text-3)", cursor: "pointer" }, children: _jsx(Users, { size: 16 }) }), _jsx("button", { onClick: () => setViewMode("grid"), style: { padding: "6px 10px", borderRadius: "var(--radius-sm)", border: `1px solid ${viewMode === "grid" ? "var(--brand)" : "var(--border)"}`, background: viewMode === "grid" ? "var(--brand-light)" : "transparent", color: viewMode === "grid" ? "var(--brand)" : "var(--text-3)", cursor: "pointer" }, children: _jsx(Grid, { size: 16 }) })] })] }), _jsx(CommercialFilters, { filters: { status: filterStatus }, setFilters: (f) => setFilterStatus(f.status), sortBy: sortBy, setSortBy: setSortBy })] }), _jsx("div", { style: { background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, overflow: "hidden" }, children: viewMode === "list" ? (_jsx(CommercialTable, { commerciaux: filteredData, onView: setSelectedCommercial, formatCurrency: formatCurrency, getPerformanceColor: getPerformanceColor, getPerformanceLabel: getPerformanceLabel })) : (_jsx(CommercialGrid, { commerciaux: filteredData, onView: setSelectedCommercial, formatCurrency: formatCurrency, getPerformanceColor: getPerformanceColor, getPerformanceLabel: getPerformanceLabel })) }), _jsx(CommercialDetailModal, { commercial: selectedCommercial, onClose: () => setSelectedCommercial(null), formatCurrency: formatCurrency, getPerformanceColor: getPerformanceColor })] }));
};
export default CommerciauxPage;
