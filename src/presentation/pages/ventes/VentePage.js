import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/presentation/pages/ventes/VentesPage.tsx (version corrigée)
import { useEffect, useState, useMemo } from "react";
import { Plus } from "lucide-react";
import { useVenteStore } from "@/presentation/stores/venteStore";
import { useAuthStore } from "@/presentation/stores/authStore";
import { Role } from "@/core/constants/roles";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/core/constants/routes";
import { LoadingPage } from "@/presentation/components/ui/LoadingPage";
import { ErrorPage } from "@/presentation/components/ui/ErrorPage";
import { PageHeader } from "@/presentation/components/ui/PageHeader";
import { calculateVenteStats, filterVentes } from "@/core/helpers/VenteHelpers";
import { Pagination } from "@/presentation/components/Pagination";
import { VenteDetailModal } from "@/presentation/components/vente/VenteDetailModal";
import { VenteFilters } from "@/presentation/components/vente/VenteFilters";
import { VentePaymentDistribution } from "@/presentation/components/vente/VentePaymentDistribution";
import { VenteStats } from "@/presentation/components/vente/VenteStats";
import { VenteTable } from "@/presentation/components/vente/VenteTable";
export function VentesPage() {
    const { filtered, isLoading, error, searchQuery, fetchCommercialVentes, fetchVentes, search } = useVenteStore();
    const { user } = useAuthStore();
    const navigate = useNavigate();
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);
    const [selectedVente, setSelectedVente] = useState(null);
    const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState({
        statut: '',
        modeAchat: '',
        modePaiement: '',
        commercial: '',
        client: '',
        dateDebut: '',
        dateFin: '',
        montantMin: '',
        montantMax: '',
    });
    useEffect(() => {
        user?.role === Role.COMMERCIAL ? fetchCommercialVentes(user.id) : fetchVentes();
    }, [user]);
    useEffect(() => { setCurrentPage(1); }, [searchQuery, filters]);
    const stats = useMemo(() => calculateVenteStats(filtered), [filtered]);
    const filteredVentes = useMemo(() => filterVentes(filtered, searchQuery, filters), [filtered, searchQuery, filters]);
    const totalItems = filteredVentes.length;
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentItems = filteredVentes.slice(startIndex, Math.min(startIndex + itemsPerPage, totalItems));
    const filterCount = Object.values(filters).filter(Boolean).length;
    const clearFilters = () => {
        setFilters({
            statut: '',
            modeAchat: '',
            modePaiement: '',
            commercial: '',
            client: '',
            dateDebut: '',
            dateFin: '',
            montantMin: '',
            montantMax: '',
        });
        setShowFilters(false);
    };
    if (isLoading && filteredVentes.length === 0)
        return _jsx(LoadingPage, { message: "Chargement des ventes..." });
    if (error)
        return _jsx(ErrorPage, { error: error, onRetry: fetchVentes, icon: "\uD83D\uDED2" });
    return (_jsxs("div", { style: { padding: "24px 28px", maxWidth: 1400, margin: "0 auto", display: "flex", flexDirection: "column", gap: 24 }, children: [_jsx(PageHeader, { title: "Ventes", subtitle: "G\u00E9rez l'ensemble de vos ventes", onRefresh: fetchVentes, isLoading: isLoading, actions: _jsxs("button", { onClick: () => { if (user?.role === Role.COMMERCIAL)
                        navigate(ROUTES.VENTE_CREATE); }, style: { background: "var(--brand)", color: "white", border: "none", borderRadius: 8, padding: "8px 20px", fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }, children: [_jsx(Plus, { size: 18 }), " Nouvelle vente"] }) }), _jsx(VenteStats, { stats: stats }), _jsx(VentePaymentDistribution, { paiements: stats.paiements }), _jsx(VenteFilters, { searchQuery: searchQuery, setSearchQuery: search, filters: filters, setFilters: setFilters, showFilters: showFilters, setShowFilters: setShowFilters, clearFilters: clearFilters, onRefresh: fetchVentes, isLoading: isLoading }), _jsxs("div", { style: { background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, overflow: "hidden" }, children: [_jsx(VenteTable, { ventes: currentItems, onView: setSelectedVente }), totalItems > 0 && (_jsx(Pagination, { currentPage: currentPage, totalPages: totalPages, totalItems: totalItems, startIndex: startIndex, endIndex: Math.min(startIndex + itemsPerPage, totalItems), itemsPerPage: itemsPerPage, onPageChange: setCurrentPage, onItemsPerPageChange: setItemsPerPage }))] }), _jsx(VenteDetailModal, { vente: selectedVente, onClose: () => setSelectedVente(null) })] }));
}
export default VentesPage;
export const VenteDetailPage = (() => {
    return (_jsx("div", {}));
});
