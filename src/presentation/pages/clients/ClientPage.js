import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/presentation/pages/clients/ClientsPage.tsx (version finale refactorisée)
import { useEffect, useState, useMemo } from "react";
import { Plus, Users, UserCheck, UserX, Building2 } from "lucide-react";
import { useClientStore } from "@/presentation/stores/clientStore";
import { useAuthStore } from "@/presentation/stores/authStore";
import { Role } from "@/core/constants/roles";
import { LoadingPage } from "@/presentation/components/ui/LoadingPage";
import { ErrorPage } from "@/presentation/components/ui/ErrorPage";
import { PageHeader } from "@/presentation/components/ui/PageHeader";
import { SearchBar } from "@/presentation/components/ui/SearchBar";
import { calculateClientStats, filterClients } from "@/core/helpers/ClientHelpers";
import { StatsCards, ClientFilters, ClientTable } from "@/presentation/components/clients";
import { Pagination } from "@/presentation/components/Pagination";
import { ClientDetailModal } from "@/presentation/components/clients/ClientDetailModal";
import { ROUTES } from "@/core/constants/routes";
import { useNavigate } from "react-router-dom";
export function ClientsPage() {
    const { clients, filtered, isLoading, error, searchQuery, fetchClients, fetchCommercialClients, search } = useClientStore();
    const { user } = useAuthStore();
    const navigate = useNavigate();
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);
    const [selectedClient, setSelectedClient] = useState(null); // ← Correction 1
    const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState({ type: '', status: '', ville: '' }); // ← Correction 2
    useEffect(() => {
        user?.role === Role.COMMERCIAL ? fetchCommercialClients(user.id) : fetchClients();
    }, [user]);
    useEffect(() => { setCurrentPage(1); }, [searchQuery, filters]);
    const stats = useMemo(() => calculateClientStats(clients), [clients]);
    const filteredClients = useMemo(() => filterClients(filtered, searchQuery, filters), [filtered, searchQuery, filters]);
    const totalItems = filteredClients.length;
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentItems = filteredClients.slice(startIndex, Math.min(startIndex + itemsPerPage, totalItems));
    const filterCount = Object.values(filters).filter(Boolean).length;
    const clearFilters = () => { setFilters({ type: '', status: '', ville: '' }); setShowFilters(false); };
    if (isLoading && clients.length === 0)
        return _jsx(LoadingPage, { message: "Chargement des clients..." });
    if (error)
        return _jsx(ErrorPage, { error: error, onRetry: fetchClients });
    return (_jsxs("div", { style: { padding: "24px 28px", maxWidth: 1400, margin: "0 auto", display: "flex", flexDirection: "column", gap: 24 }, children: [_jsx(PageHeader, { title: "Clients", subtitle: "G\u00E9rez votre base de clients", onRefresh: fetchClients, isLoading: isLoading, actions: _jsxs("button", { onClick: () => navigate(ROUTES.CLIENT_CREATE), style: {
                        background: "var(--brand)",
                        color: "white",
                        border: "none",
                        borderRadius: 8,
                        padding: "8px 20px",
                        fontSize: 13,
                        fontWeight: 600,
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                    }, children: [_jsx(Plus, { size: 18 }), " Nouveau client"] }) }), _jsx(StatsCards, { stats: [
                    { label: "Total clients", value: stats.total, icon: _jsx(Users, { size: 18 }), color: "var(--brand)" },
                    { label: "Actifs", value: stats.actifs, icon: _jsx(UserCheck, { size: 18 }), color: "var(--success)" },
                    { label: "Inactifs", value: stats.inactifs, icon: _jsx(UserX, { size: 18 }), color: "var(--danger)" },
                    { label: "Entreprises", value: stats.entreprises, icon: _jsx(Building2, { size: 18 }), color: "var(--warning)" },
                ] }), _jsxs("div", { style: {
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                    borderRadius: 12,
                    padding: "16px 20px",
                }, children: [_jsx(SearchBar, { value: searchQuery, onChange: search, placeholder: "Rechercher un client...", onFilterToggle: () => setShowFilters(!showFilters), showFilter: showFilters, filterCount: filterCount }), showFilters && (_jsx(ClientFilters, { filters: filters, setFilters: setFilters, onClear: clearFilters }))] }), _jsxs("div", { style: { background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, overflow: "hidden" }, children: [_jsx(ClientTable, { clients: currentItems, onView: (client) => setSelectedClient(client) }), _jsx(Pagination, { currentPage: currentPage, totalPages: totalPages, totalItems: totalItems, startIndex: startIndex, endIndex: Math.min(startIndex + itemsPerPage, totalItems), itemsPerPage: itemsPerPage, onPageChange: setCurrentPage, onItemsPerPageChange: setItemsPerPage })] }), _jsx(ClientDetailModal, { client: selectedClient, onClose: () => setSelectedClient(null) })] }));
}
export default ClientsPage;
export const ClientDetailPage = (() => {
    return (_jsx("div", {}));
});
