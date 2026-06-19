// src/presentation/pages/motos/MotosPage.tsx (version finale refactorisée)
import { useEffect, useState, useMemo } from "react";
import { Plus, Bike, CheckCircle, Package, AlertTriangle, Grid, List, RefreshCw, Download } from "lucide-react";
import { useMotoStore } from "@/presentation/stores/motoStore";
import { LoadingPage } from "@/presentation/components/ui/LoadingPage";
import { ErrorPage } from "@/presentation/components/ui/ErrorPage";
import { PageHeader } from "@/presentation/components/ui/PageHeader";
import { formatPrice } from "@/core/helpers/helpers";
import { calculateMotoStats, filterMotos } from "@/core/helpers/MotoHelpers";
import { Moto } from "@/domain/models/Moto";
import { StatsCards } from "@/presentation/components/clients";
import { MotoDetailModal } from "@/presentation/components/moto/MotoDetailModal";
import { MotoFilters } from "@/presentation/components/moto/MotoFilters";
import { MotoGrid } from "@/presentation/components/moto/MotoGrid";
import { MotoTable } from "@/presentation/components/moto/MotoTable";
import { Pagination } from "@/presentation/components/Pagination";
import { SearchBar } from "@/presentation/components/ui/SearchBar";

export function MotosPage() {
  const { motos, filtered, isLoading, error, searchQuery, fetchMotos, search } = useMotoStore();

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [selectedMoto, setSelectedMoto] = useState<Moto | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');
  const [filters, setFilters] = useState({
    category: '',
    disponible: '' as 'true' | 'false' | '',
    prixMin: '',
    prixMax: '',
    marque: '',
  });

  useEffect(() => { fetchMotos(); }, []);
  useEffect(() => { setCurrentPage(1); }, [searchQuery, filters]);

  const stats = useMemo(() => calculateMotoStats(motos), [motos]);
  const filteredMotos = useMemo(() => filterMotos(filtered, searchQuery, filters), [filtered, searchQuery, filters]);

  const totalItems = filteredMotos.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredMotos.slice(startIndex, Math.min(startIndex + itemsPerPage, totalItems));
  const filterCount = Object.values(filters).filter(Boolean).length;

  const clearFilters = () => {
    setFilters({ category: '', disponible: '', prixMin: '', prixMax: '', marque: '' });
    setShowFilters(false);
  };

  if (isLoading && motos.length === 0) return <LoadingPage message="Chargement des motos..." />;
  if (error) return <ErrorPage error={error} onRetry={fetchMotos} icon="🏍️" />;

  return (
    <div style={{ padding: "24px 28px", maxWidth: 1400, margin: "0 auto", display: "flex", flexDirection: "column", gap: 24 }}>
      <PageHeader
        title="Catalogue Motos"
        subtitle="Gérez votre catalogue de motos"
        onRefresh={fetchMotos}
        isLoading={isLoading}
        actions={
          <>
            <button style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", borderRadius: "var(--radius-md)", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-2)", fontSize: 12, cursor: "pointer" }}>
              <Download size={16} /> Exporter
            </button>
            <button style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 20px", borderRadius: "var(--radius-md)", border: "none", background: "var(--brand)", color: "white", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
              <Plus size={18} /> Nouvelle moto
            </button>
          </>
        }
      />

      <StatsCards stats={[
        { label: "Total modèles", value: stats.total, icon: <Bike size={18} />, color: "var(--brand)" },
        { label: "Disponibles", value: stats.disponibles, icon: <CheckCircle size={18} />, color: "var(--success)" },
        { label: "Stock total", value: stats.stockTotal, icon: <Package size={18} />, color: "var(--warning)" },
        { label: "Stock faible", value: stats.stockFaible, icon: <AlertTriangle size={18} />, color: "var(--danger)" },
        { label: "Catégories", value: stats.categories, icon: <Grid size={18} />, color: "var(--purple)" },
      ]} />

      <div style={{ display: "flex", flexDirection: "column", gap: 12, background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: "16px 20px" }}>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
          <SearchBar
            value={searchQuery}
            onChange={search}
            placeholder="Rechercher un modèle..."
            onFilterToggle={() => setShowFilters(!showFilters)}
            showFilter={showFilters}
            filterCount={filterCount}
          />

          <div style={{ display: "flex", borderRadius: 8, border: "1px solid var(--border)", overflow: "hidden" }}>
            <button
              onClick={() => setViewMode('table')}
              style={{ padding: "6px 12px", background: viewMode === 'table' ? "var(--brand-light)" : "transparent", border: "none", color: viewMode === 'table' ? "var(--brand)" : "var(--text-2)", cursor: "pointer" }}
            >
              <List size={16} />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              style={{ padding: "6px 12px", background: viewMode === 'grid' ? "var(--brand-light)" : "transparent", border: "none", color: viewMode === 'grid' ? "var(--brand)" : "var(--text-2)", cursor: "pointer" }}
            >
              <Grid size={16} />
            </button>
          </div>
        </div>

        {showFilters && (
          <MotoFilters filters={filters} setFilters={setFilters} onClear={clearFilters} />
        )}
      </div>

      <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, overflow: "hidden" }}>
        {viewMode === 'table' ? (
          <MotoTable motos={currentItems} onView={setSelectedMoto} formatPrice={formatPrice} />
        ) : (
          <MotoGrid motos={currentItems} onView={setSelectedMoto} formatPrice={formatPrice} />
        )}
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

      <MotoDetailModal moto={selectedMoto} onClose={() => setSelectedMoto(null)} formatPrice={formatPrice} />
    </div>
  );
}

export default MotosPage;


export const MotoDetailPage = (() => {
  return (<div></div>);
});

export const MotoCreatePage = (() => {
  return (<div></div>);
});