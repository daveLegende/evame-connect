import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
// src/presentation/pages/techniciens/TechnicienPage.tsx (version finale refactorisée)
import { useEffect, useState, useMemo } from "react";
import { Download, UserPlus } from "lucide-react";
import { useTechnicienStore } from "@/presentation/stores/technicienStore";
import { LoadingPage } from "@/presentation/components/ui/LoadingPage";
import { ErrorPage } from "@/presentation/components/ui/ErrorPage";
import { PageHeader } from "@/presentation/components/ui/PageHeader";
import { calculateTechnicienStats, filterTechniciens, sortTechniciens } from "@/core/helpers/TechnicienHelpers";
export const TechnicienPage = () => {
    const { techniciens, isLoading, error, fetchTechniciens } = useTechnicienStore();
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedTechnicien, setSelectedTechnicien] = useState(null);
    const [filterStatus, setFilterStatus] = useState("all");
    const [filterSpecialite, setFilterSpecialite] = useState("all");
    const [viewMode, setViewMode] = useState("list");
    const [sortBy, setSortBy] = useState("nom");
    useEffect(() => { fetchTechniciens(); }, []);
    const stats = useMemo(() => calculateTechnicienStats(techniciens), [techniciens]);
    const displayData = useMemo(() => {
        const filtered = filterTechniciens(techniciens, searchTerm, filterStatus, filterSpecialite);
        return sortTechniciens(filtered, sortBy);
    }, [techniciens, searchTerm, filterStatus, filterSpecialite, sortBy]);
    if (isLoading && techniciens.length === 0)
        return _jsx(LoadingPage, { message: "Chargement des techniciens..." });
    if (error)
        return _jsx(ErrorPage, { error: error, onRetry: fetchTechniciens, icon: "\uD83D\uDD27" });
    return (_jsxs("div", { style: { maxWidth: 1400, margin: "0 auto", padding: "24px 28px" }, children: [_jsx(PageHeader, { title: "Techniciens SAV", subtitle: "G\u00E9rez l'\u00E9quipe technique et suivez leurs interventions", onRefresh: fetchTechniciens, isLoading: isLoading, actions: _jsxs(_Fragment, { children: [_jsxs("button", { style: { display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", borderRadius: "var(--radius-md)", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-2)", fontSize: 12, cursor: "pointer" }, children: [_jsx(Download, { size: 16 }), " Exporter"] }), _jsxs("button", { style: { display: "flex", alignItems: "center", gap: 8, padding: "8px 20px", borderRadius: "var(--radius-md)", border: "none", background: "var(--brand)", color: "white", fontSize: 13, fontWeight: 600, cursor: "pointer" }, children: [_jsx(UserPlus, { size: 18 }), " Ajouter"] })] }) }), _jsx(TechnicienStats, { stats: stats }), _jsx(TechnicienFilters, { searchTerm: searchTerm, setSearchTerm: setSearchTerm, filterStatus: filterStatus, setFilterStatus: setFilterStatus, filterSpecialite: filterSpecialite, setFilterSpecialite: setFilterSpecialite, sortBy: sortBy, setSortBy: setSortBy, viewMode: viewMode, setViewMode: setViewMode }), _jsx("div", { style: { background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, overflow: "hidden" }, children: viewMode === "list" ? (_jsx(TechnicienTable, { techniciens: displayData, onView: setSelectedTechnicien })) : (_jsx(TechnicienGrid, { techniciens: displayData, onView: setSelectedTechnicien })) }), _jsx(TechnicienDetailModal, { technicien: selectedTechnicien, onClose: () => setSelectedTechnicien(null) })] }));
};
import { TechnicienDetailModal } from "@/presentation/components/technicien/TechnicienDetailModal";
import { TechnicienFilters } from "@/presentation/components/technicien/TechnicienFilters";
import { TechnicienGrid } from "@/presentation/components/technicien/TechnicienGrid";
import { TechnicienStats } from "@/presentation/components/technicien/TechnicienStats";
import { TechnicienTable } from "@/presentation/components/technicien/TechnicienTable";
export default TechnicienPage;
