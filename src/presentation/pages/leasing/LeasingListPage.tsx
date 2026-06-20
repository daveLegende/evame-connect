// src/presentation/pages/leasing/LeasingPage.tsx
import { useEffect, useState, useMemo } from "react";
import { Plus, RefreshCw } from "lucide-react";
import { useLeasingStore } from "@/presentation/stores/leasingStore";
import { useAuthStore } from "@/presentation/stores/authStore";
import { Role } from "@/core/constants/roles";
import { LeasingContrat } from "@/domain/models/LeasingContrat";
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
  const [selectedContrat, setSelectedContrat] = useState<LeasingContrat | null>(null);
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

  if (isLoading && contrats.length === 0) return <div style={{ display: "flex", justifyContent: "center", padding: 60 }}><RefreshCw size={32} className="animate-spin" style={{ color: "var(--brand)" }} /></div>;
  if (error) return <div style={{ padding: 60, textAlign: "center", color: "var(--danger)" }}>Erreur: {error}</div>;

  return (
    <div style={{ padding: "24px 28px", maxWidth: 1400, margin: "0 auto", display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: "var(--text-1)", margin: 0 }}>Contrats Leasing</h1>
          <p style={{ fontSize: 13, color: "var(--text-3)", margin: "4px 0 0" }}>Gérez vos contrats de leasing moto</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={fetchContrats} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 8, padding: "8px 16px", fontSize: 13, fontWeight: 500, color: "var(--text-2)", cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
            <RefreshCw size={16} className={isLoading ? "animate-spin" : ""} /> Actualiser
          </button>
          <button onClick={() => navigate(ROUTES.LEASING_CREATE)} style={{ background: "var(--brand)", color: "white", border: "none", borderRadius: 8, padding: "8px 20px", fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
            <Plus size={18} /> Nouveau contrat
          </button>
        </div>
      </div>

      <LeasingStats stats={stats} formatPrice={formatPrice} />
      
      <LeasingFilters
        searchQuery={searchQuery} setSearchQuery={setSearchQuery}
        filters={filters} setFilters={setFilters}
        showFilters={showFilters} setShowFilters={setShowFilters}
        clearFilters={clearFilters}
        isLoading={isLoading} onRefresh={fetchContrats}
      />

      <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, overflow: "hidden" }}>
        <LeasingTable contrats={currentItems} onView={setSelectedContrat} />
        <Pagination
          currentPage={currentPage} totalPages={totalPages} totalItems={totalItems}
          startIndex={startIndex} endIndex={Math.min(startIndex + itemsPerPage, totalItems)}
          itemsPerPage={itemsPerPage} onPageChange={setCurrentPage} onItemsPerPageChange={setItemsPerPage}
        />
      </div>

      <LeasingDetailModal contrat={selectedContrat} onClose={() => setSelectedContrat(null)} />

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .animate-spin { animation: spin 1s linear infinite; }
      `}</style>
    </div>
  );
}

export default LeasingPage;