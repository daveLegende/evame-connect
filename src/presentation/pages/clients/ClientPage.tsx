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
import { Client } from "@/domain/models/Client";
import { ROUTES } from "@/core/constants/routes";
import { useNavigate } from "react-router-dom";

// Types
interface Filters {
  type: 'particulier' | 'entreprise' | '';
  status: 'actif' | 'inactif' | '';
  ville: string;
}

export function ClientsPage() {
  const { clients, filtered, isLoading, error, searchQuery, fetchClients, fetchCommercialClients, search } = useClientStore();
  const { user } = useAuthStore();
  const navigate = useNavigate();

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null); // ← Correction 1
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<Filters>({ type: '', status: '', ville: '' }); // ← Correction 2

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

  if (isLoading && clients.length === 0) return <LoadingPage message="Chargement des clients..." />;
  if (error) return <ErrorPage error={error} onRetry={fetchClients} />;

  return (
    <div style={{ padding: "24px 28px", maxWidth: 1400, margin: "0 auto", display: "flex", flexDirection: "column", gap: 24 }}>
      <PageHeader
        title="Clients"
        subtitle="Gérez votre base de clients"
        onRefresh={fetchClients}
        isLoading={isLoading}
        actions={
          <button 
          onClick={() => navigate(ROUTES.CLIENT_CREATE)}
          style={{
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
          }}>
            <Plus size={18} /> Nouveau client
          </button>
        }
      />

      <StatsCards stats={[
        { label: "Total clients", value: stats.total, icon: <Users size={18} />, color: "var(--brand)" },
        { label: "Actifs", value: stats.actifs, icon: <UserCheck size={18} />, color: "var(--success)" },
        { label: "Inactifs", value: stats.inactifs, icon: <UserX size={18} />, color: "var(--danger)" },
        { label: "Entreprises", value: stats.entreprises, icon: <Building2 size={18} />, color: "var(--warning)" },
      ]} />

      <div style={{
        display: "flex",
        flexDirection: "column",
        gap: 12,
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: 12,
        padding: "16px 20px",
      }}>
        <SearchBar
          value={searchQuery}
          onChange={search}
          placeholder="Rechercher un client..."
          onFilterToggle={() => setShowFilters(!showFilters)}
          showFilter={showFilters}
          filterCount={filterCount}
        />
        {showFilters && (
          <ClientFilters 
            filters={filters} 
            setFilters={setFilters} 
            onClear={clearFilters} 
          />
        )}
      </div>

      <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, overflow: "hidden" }}>
        <ClientTable 
          clients={currentItems} 
          onView={(client) => setSelectedClient(client)}
        />
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalItems}
          startIndex={startIndex}
          endIndex={Math.min(startIndex + itemsPerPage, totalItems)}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
          onItemsPerPageChange={setItemsPerPage}
        />
      </div>

      <ClientDetailModal client={selectedClient} onClose={() => setSelectedClient(null)} />
    </div>
  );
}

export default ClientsPage;



export const ClientDetailPage = (() => {
  return (
    <div></div>
  );
})