// src/presentation/pages/ventes/VentesPage.tsx (version corrigée)
import { useEffect, useState, useMemo } from "react";
import { Plus, RefreshCw } from "lucide-react";
import { useVenteStore } from "@/presentation/stores/venteStore";
import { useAuthStore } from "@/presentation/stores/authStore";
import { Role } from "@/core/constants/roles";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/core/constants/routes";
import { LoadingPage } from "@/presentation/components/ui/LoadingPage";
import { ErrorPage } from "@/presentation/components/ui/ErrorPage";
import { PageHeader } from "@/presentation/components/ui/PageHeader";
import { StatutVente, ModeAchat, ModePaiement, Vente } from "@/domain/models/Vente";
import { calculateVenteStats, filterVentes } from "@/core/helpers/VenteHelpers";
import { Pagination } from "@/presentation/components/Pagination";
import { VenteDetailModal } from "@/presentation/components/vente/VenteDetailModal";
import { VenteFilters } from "@/presentation/components/vente/VenteFilters";
import { VentePaymentDistribution } from "@/presentation/components/vente/VentePaymentDistribution";
import { VenteStats } from "@/presentation/components/vente/VenteStats";
import { VenteTable } from "@/presentation/components/vente/VenteTable";

// Types pour les filtres
interface Filters {
  statut: StatutVente | '';
  modeAchat: ModeAchat | '';
  modePaiement: ModePaiement | '';
  commercial: string;
  client: string;
  dateDebut: string;
  dateFin: string;
  montantMin: string;
  montantMax: string;
}

export function VentesPage() {
  const { filtered, isLoading, error, searchQuery, fetchCommercialVentes, fetchVentes, search } = useVenteStore();
  const { user } = useAuthStore();
  const navigate = useNavigate();

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [selectedVente, setSelectedVente] = useState<Vente | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<Filters>({ // ← Correction : typage explicite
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

  if (isLoading && filteredVentes.length === 0) return <LoadingPage message="Chargement des ventes..." />;
  if (error) return <ErrorPage error={error} onRetry={fetchVentes} icon="🛒" />;

  return (
    <div style={{ padding: "24px 28px", maxWidth: 1400, margin: "0 auto", display: "flex", flexDirection: "column", gap: 24 }}>
      <PageHeader
        title="Ventes"
        subtitle="Gérez l'ensemble de vos ventes"
        onRefresh={fetchVentes}
        isLoading={isLoading}
        actions={
          <button onClick={() => { if (user?.role === Role.COMMERCIAL) navigate(ROUTES.VENTE_CREATE); }} style={{ background: "var(--brand)", color: "white", border: "none", borderRadius: 8, padding: "8px 20px", fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
            <Plus size={18} /> Nouvelle vente
          </button>
        }
      />

      <VenteStats stats={stats} />
      <VentePaymentDistribution paiements={stats.paiements} />

      <VenteFilters
        searchQuery={searchQuery}
        setSearchQuery={search}
        filters={filters}
        setFilters={setFilters}
        showFilters={showFilters}
        setShowFilters={setShowFilters}
        clearFilters={clearFilters}
        onRefresh={fetchVentes}
        isLoading={isLoading}
      />

      <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, overflow: "hidden" }}>
        <VenteTable ventes={currentItems} onView={setSelectedVente} />
        {totalItems > 0 && (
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
        )}
      </div>

      <VenteDetailModal vente={selectedVente} onClose={() => setSelectedVente(null)} />
    </div>
  );
}

export default VentesPage;



export const VenteDetailPage = (() => {
    return(<div></div>);
});