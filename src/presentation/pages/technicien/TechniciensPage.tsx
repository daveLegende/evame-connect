// src/presentation/pages/techniciens/TechnicienPage.tsx (version finale refactorisée)
import { useEffect, useState, useMemo } from "react";
import { Wrench, RefreshCw, Download, UserPlus } from "lucide-react";
import { useTechnicienStore } from "@/presentation/stores/technicienStore";
import { LoadingPage } from "@/presentation/components/ui/LoadingPage";
import { ErrorPage } from "@/presentation/components/ui/ErrorPage";
import { PageHeader } from "@/presentation/components/ui/PageHeader";
import { calculateTechnicienStats, filterTechniciens, sortTechniciens } from "@/core/helpers/TechnicienHelpers";

export const TechnicienPage = () => {
  const { techniciens, isLoading, error, fetchTechniciens } = useTechnicienStore();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTechnicien, setSelectedTechnicien] = useState<Technicien | null>(null);
  const [filterStatus, setFilterStatus] = useState<"all" | "actif" | "inactif">("all");
  const [filterSpecialite, setFilterSpecialite] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");
  const [sortBy, setSortBy] = useState<"nom" | "interventions" | "satisfaction" | "specialite">("nom");

  useEffect(() => { fetchTechniciens(); }, []);

  const stats = useMemo(() => calculateTechnicienStats(techniciens), [techniciens]);
  const displayData = useMemo(() => {
    const filtered = filterTechniciens(techniciens, searchTerm, filterStatus, filterSpecialite);
    return sortTechniciens(filtered, sortBy);
  }, [techniciens, searchTerm, filterStatus, filterSpecialite, sortBy]);

  if (isLoading && techniciens.length === 0) return <LoadingPage message="Chargement des techniciens..." />;
  if (error) return <ErrorPage error={error} onRetry={fetchTechniciens} icon="🔧" />;

  return (
    <div style={{ maxWidth: 1400, margin: "0 auto", padding: "24px 28px" }}>
      <PageHeader
        title="Techniciens SAV"
        subtitle="Gérez l'équipe technique et suivez leurs interventions"
        onRefresh={fetchTechniciens}
        isLoading={isLoading}
        actions={
          <>
            <button style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", borderRadius: "var(--radius-md)", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-2)", fontSize: 12, cursor: "pointer" }}>
              <Download size={16} /> Exporter
            </button>
            <button style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 20px", borderRadius: "var(--radius-md)", border: "none", background: "var(--brand)", color: "white", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
              <UserPlus size={18} /> Ajouter
            </button>
          </>
        }
      />

      <TechnicienStats stats={stats} />

      <TechnicienFilters
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        filterStatus={filterStatus}
        setFilterStatus={setFilterStatus}
        filterSpecialite={filterSpecialite}
        setFilterSpecialite={setFilterSpecialite}
        sortBy={sortBy}
        setSortBy={setSortBy}
        viewMode={viewMode}
        setViewMode={setViewMode}
      />

      <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, overflow: "hidden" }}>
        {viewMode === "list" ? (
          <TechnicienTable techniciens={displayData} onView={setSelectedTechnicien} />
        ) : (
          <TechnicienGrid techniciens={displayData} onView={setSelectedTechnicien} />
        )}
      </div>

      <TechnicienDetailModal technicien={selectedTechnicien} onClose={() => setSelectedTechnicien(null)} />
    </div>
  );
};

// Import manquant
import { Technicien } from "@/domain/models/Technicien";
import { TechnicienDetailModal } from "@/presentation/components/technicien/TechnicienDetailModal";
import { TechnicienFilters } from "@/presentation/components/technicien/TechnicienFilters";
import { TechnicienGrid } from "@/presentation/components/technicien/TechnicienGrid";
import { TechnicienStats } from "@/presentation/components/technicien/TechnicienStats";
import { TechnicienTable } from "@/presentation/components/technicien/TechnicienTable";

export default TechnicienPage;