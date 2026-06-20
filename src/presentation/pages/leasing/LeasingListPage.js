import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/presentation/pages/leasing/LeasingPage.tsx
import { useEffect, useState, useMemo } from "react";
import { Plus, RefreshCw } from "lucide-react";
import { useLeasingStore } from "@/presentation/stores/leasingStore";
import { useAuthStore } from "@/presentation/stores/authStore";
import { Role } from "@/core/constants/roles";
import { calculateStats, filterContrats, formatPrice } from "@/core/helpers/helpers";
import { LeasingDetailModal } from "@/presentation/components/leasing/LeasingDetailModal";
import { LeasingFilters } from "@/presentation/components/leasing/LeasingFilter";
import { LeasingStats } from "@/presentation/components/leasing/LeasingStat";
import { LeasingTable } from "@/presentation/components/leasing/LeasingTable";
import { Pagination } from "@/presentation/components/Pagination";
import { ROUTES } from "@/core/constants/routes";
import { useNavigate } from "react-router-dom";
export function LeasingPage() {
    const { contrats, isLoading, error, fetchContrats, fetchCommercialContrats } = useLeasingStore();
    const { user } = useAuthStore();
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);
    const [selectedContrat, setSelectedContrat] = useState(null);
    const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState({ statut: '', frequence: '', client: '', moto: '', montantMin: '', montantMax: '' });
    useEffect(() => {
        user?.role === Role.COMMERCIAL ? fetchCommercialContrats(user.id) : fetchContrats();
    }, [user]);
    const stats = useMemo(() => calculateStats(contrats), [contrats]);
    const filtered = useMemo(() => filterContrats(contrats, searchQuery, filters), [contrats, searchQuery, filters]);
    const totalItems = filtered.length;
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentItems = filtered.slice(startIndex, Math.min(startIndex + itemsPerPage, totalItems));
    const clearFilters = () => { setFilters({ statut: '', frequence: '', client: '', moto: '', montantMin: '', montantMax: '' }); setShowFilters(false); };
    if (isLoading && contrats.length === 0)
        return _jsx("div", { style: { display: "flex", justifyContent: "center", padding: 60 }, children: _jsx(RefreshCw, { size: 32, className: "animate-spin", style: { color: "var(--brand)" } }) });
    if (error)
        return _jsxs("div", { style: { padding: 60, textAlign: "center", color: "var(--danger)" }, children: ["Erreur: ", error] });
    return (_jsxs("div", { style: { padding: "24px 28px", maxWidth: 1400, margin: "0 auto", display: "flex", flexDirection: "column", gap: 24 }, children: [_jsxs("div", { style: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }, children: [_jsxs("div", { children: [_jsx("h1", { style: { fontSize: 22, fontWeight: 700, color: "var(--text-1)", margin: 0 }, children: "Contrats Leasing" }), _jsx("p", { style: { fontSize: 13, color: "var(--text-3)", margin: "4px 0 0" }, children: "G\u00E9rez vos contrats de leasing moto" })] }), _jsxs("div", { style: { display: "flex", gap: 10 }, children: [_jsxs("button", { onClick: fetchContrats, style: { background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 8, padding: "8px 16px", fontSize: 13, fontWeight: 500, color: "var(--text-2)", cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }, children: [_jsx(RefreshCw, { size: 16, className: isLoading ? "animate-spin" : "" }), " Actualiser"] }), _jsxs("button", { onClick: () => navigate(ROUTES.LEASING_CREATE), style: { background: "var(--brand)", color: "white", border: "none", borderRadius: 8, padding: "8px 20px", fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }, children: [_jsx(Plus, { size: 18 }), " Nouveau contrat"] })] })] }), _jsx(LeasingStats, { stats: stats, formatPrice: formatPrice }), _jsx(LeasingFilters, { searchQuery: searchQuery, setSearchQuery: setSearchQuery, filters: filters, setFilters: setFilters, showFilters: showFilters, setShowFilters: setShowFilters, clearFilters: clearFilters, isLoading: isLoading, onRefresh: fetchContrats }), _jsxs("div", { style: { background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, overflow: "hidden" }, children: [_jsx(LeasingTable, { contrats: currentItems, onView: setSelectedContrat }), _jsx(Pagination, { currentPage: currentPage, totalPages: totalPages, totalItems: totalItems, startIndex: startIndex, endIndex: Math.min(startIndex + itemsPerPage, totalItems), itemsPerPage: itemsPerPage, onPageChange: setCurrentPage, onItemsPerPageChange: setItemsPerPage })] }), _jsx(LeasingDetailModal, { contrat: selectedContrat, onClose: () => setSelectedContrat(null) }), _jsx("style", { children: `
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .animate-spin { animation: spin 1s linear infinite; }
      ` })] }));
}
export default LeasingPage;
