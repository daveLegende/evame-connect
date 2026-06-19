// src/presentation/pages/commerciaux/CommerciauxPage.tsx (version finale refactorisée)
import { useEffect, useState, useMemo } from "react";
import { Plus, Users, UserCheck, UserX, Building2, RefreshCw, Download, UserPlus, Search, Grid } from "lucide-react";
import { useCommercialStore } from "@/presentation/stores/commerciauxStore";
import { useAuthStore } from "@/presentation/stores/authStore";
import { LoadingPage } from "@/presentation/components/ui/LoadingPage";
import { ErrorPage } from "@/presentation/components/ui/ErrorPage";
import { PageHeader } from "@/presentation/components/ui/PageHeader";
import {
  calculateCommercialStats,
  filterCommercials,
  sortCommercials,
  getPerformanceColor,
  getPerformanceLabel,
  formatCurrency,
} from "@/core/helpers/CommercialHelpers";
import { Commercial } from "@/domain/models/Commercial";
import { StatsCards } from "@/presentation/components/clients";
import { CommercialFilters, CommercialTable, CommercialGrid, CommercialDetailModal } from "@/presentation/components/commercial";
import { SearchBar } from "@/presentation/components/ui/SearchBar";

export const CommerciauxPage = () => {
  const { commercials, isLoading, error, fetchCommercials } = useCommercialStore();
  
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCommercial, setSelectedCommercial] = useState<Commercial | null>(null);
  const [filterStatus, setFilterStatus] = useState<"all" | "actif" | "inactif">("all");
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");
  const [sortBy, setSortBy] = useState<"nom" | "ventes" | "ca" | "performance">("nom");

  useEffect(() => { fetchCommercials(); }, []);

  const stats = useMemo(() => calculateCommercialStats(commercials), [commercials]);
  const filteredData = useMemo(() => {
    const filtered = filterCommercials(commercials, searchTerm, filterStatus);
    return sortCommercials(filtered, sortBy);
  }, [commercials, searchTerm, filterStatus, sortBy]);

  if (isLoading && commercials.length === 0) return <LoadingPage message="Chargement des commerciaux..." />;
  if (error) return <ErrorPage error={error} onRetry={fetchCommercials} />;

  return (
    <div style={{ maxWidth: 1400, margin: "0 auto", padding: "24px 28px", display: "flex", flexDirection: "column", gap: 24 }}>
      <PageHeader
        title="Commerciaux"
        subtitle="Gérez l'équipe commerciale et suivez leurs performances"
        onRefresh={fetchCommercials}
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

      <StatsCards stats={[
        { label: "Total commerciaux", value: stats.total, icon: <Users size={18} />, color: "var(--brand)" },
        { label: "Actifs", value: stats.actifs, icon: <UserCheck size={18} />, color: "var(--success)" },
        { label: "Inactifs", value: stats.inactifs, icon: <UserX size={18} />, color: "var(--danger)" },
        { label: "CA total", value: formatCurrency(stats.caTotal), icon: <Building2 size={18} />, color: "var(--warning)" },
      ]} />

      <div style={{ display: "flex", flexDirection: "column", gap: 12, background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: "16px 20px" }}>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Rechercher un commercial..."
          />
          
          <div style={{ display: "flex", gap: 8 }}>
            <button
              onClick={() => setViewMode("list")}
              style={{ padding: "6px 10px", borderRadius: "var(--radius-sm)", border: `1px solid ${viewMode === "list" ? "var(--brand)" : "var(--border)"}`, background: viewMode === "list" ? "var(--brand-light)" : "transparent", color: viewMode === "list" ? "var(--brand)" : "var(--text-3)", cursor: "pointer" }}
            >
              <Users size={16} />
            </button>
            <button
              onClick={() => setViewMode("grid")}
              style={{ padding: "6px 10px", borderRadius: "var(--radius-sm)", border: `1px solid ${viewMode === "grid" ? "var(--brand)" : "var(--border)"}`, background: viewMode === "grid" ? "var(--brand-light)" : "transparent", color: viewMode === "grid" ? "var(--brand)" : "var(--text-3)", cursor: "pointer" }}
            >
              <Grid size={16} />
            </button>
          </div>
        </div>

        <CommercialFilters
          filters={{ status: filterStatus }}
          setFilters={(f) => setFilterStatus(f.status)}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />
      </div>

      <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, overflow: "hidden" }}>
        {viewMode === "list" ? (
          <CommercialTable
            commerciaux={filteredData}
            onView={setSelectedCommercial}
            formatCurrency={formatCurrency}
            getPerformanceColor={getPerformanceColor}
            getPerformanceLabel={getPerformanceLabel}
          />
        ) : (
          <CommercialGrid
            commerciaux={filteredData}
            onView={setSelectedCommercial}
            formatCurrency={formatCurrency}
            getPerformanceColor={getPerformanceColor}
            getPerformanceLabel={getPerformanceLabel}
          />
        )}
      </div>

      <CommercialDetailModal
        commercial={selectedCommercial}
        onClose={() => setSelectedCommercial(null)}
        formatCurrency={formatCurrency}
        getPerformanceColor={getPerformanceColor}
      />
    </div>
  );
};

export default CommerciauxPage;