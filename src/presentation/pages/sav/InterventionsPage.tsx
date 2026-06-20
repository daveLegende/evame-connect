// src/presentation/pages/interventions/InterventionsPage.tsx (version finale refactorisée)
import { useEffect, useState, useMemo } from "react";
import { Plus, RefreshCw } from "lucide-react";
import { useInterventionStore } from "@/presentation/stores/interventionStore";
import { useAuthStore } from "@/presentation/stores/authStore";
import { Role } from "@/core/constants/roles";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/core/constants/routes";
import { LoadingPage } from "@/presentation/components/ui/LoadingPage";
import { ErrorPage } from "@/presentation/components/ui/ErrorPage";
import { PageHeader } from "@/presentation/components/ui/PageHeader";
import { calculateInterventionStats, filterInterventions } from "@/core/helpers/InterventionHelpers";
import { Intervention } from "@/domain/models/Intervention";
import { InterventionDetailModal } from "@/presentation/components/interventions/InterventionDetailModal";
import { InterventionFilters } from "@/presentation/components/interventions/InterventionFilters";
import { InterventionStats } from "@/presentation/components/interventions/InterventionStats";
import { InterventionTable } from "@/presentation/components/interventions/InterventionTable";
import { Pagination } from "@/presentation/components/Pagination";


export function InterventionsPage() {
  const { filtered, isLoading, error, searchQuery, fetchTechnicienInterventions, fetchInterventions, search } = useInterventionStore();
  const { user } = useAuthStore();
  const navigate = useNavigate();

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [selectedIntervention, setSelectedIntervention] = useState<Intervention | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({ statut: '', type: '', priorite: '', technicien: '', client: '', dateDebut: '', dateFin: '' });

  useEffect(() => {
    user?.role === Role.SAV && user?.id ? fetchTechnicienInterventions(user.id) : fetchInterventions();
  }, [user]);

  useEffect(() => { setCurrentPage(1); }, [searchQuery, filters]);

  const stats = useMemo(() => calculateInterventionStats(filtered), [filtered]);
  const filteredInterventions = useMemo(() => filterInterventions(filtered, searchQuery, filters), [filtered, searchQuery, filters]);

  const totalItems = filteredInterventions.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredInterventions.slice(startIndex, Math.min(startIndex + itemsPerPage, totalItems));
  const filterCount = Object.values(filters).filter(Boolean).length;

  const clearFilters = () => { setFilters({ statut: '', type: '', priorite: '', technicien: '', client: '', dateDebut: '', dateFin: '' }); setShowFilters(false); };

  if (isLoading && filteredInterventions.length === 0) return <LoadingPage message="Chargement des interventions..." />;
  if (error) return <ErrorPage error={error} onRetry={fetchInterventions} icon="🔧" />;

  return (
    <div style={{ padding: "24px 28px", maxWidth: 1400, margin: "0 auto", display: "flex", flexDirection: "column", gap: 24 }}>
      <PageHeader
        title="Interventions"
        subtitle="Gérez les interventions de maintenance et réparation"
        onRefresh={fetchInterventions}
        isLoading={isLoading}
        actions={
          <button onClick={() => { if (user?.role === Role.SAV) navigate(ROUTES.SAV_CREATE); }} style={{ background: "var(--brand)", color: "white", border: "none", borderRadius: 8, padding: "8px 20px", fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
            <Plus size={18} /> Nouvelle intervention
          </button>
        }
      />

      <InterventionStats stats={stats} />

      <InterventionFilters
        searchQuery={searchQuery}
        setSearchQuery={search}
        filters={filters}
        setFilters={setFilters}
        showFilters={showFilters}
        setShowFilters={setShowFilters}
        clearFilters={clearFilters}
        onRefresh={fetchInterventions}
        isLoading={isLoading}
      />

      <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, overflow: "hidden" }}>
        <InterventionTable
          interventions={currentItems}
          onView={setSelectedIntervention}
          onAddComment={async () => {}}
          onChangeStatus={async () => {}}
          onDelete={async () => {}}
        />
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

      <InterventionDetailModal intervention={selectedIntervention} onClose={() => setSelectedIntervention(null)} />
    </div>
  );
}
export default InterventionsPage;


export const InterventionDetailPage = (() => {
    return(<div></div>);
});