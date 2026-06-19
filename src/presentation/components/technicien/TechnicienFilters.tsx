// src/presentation/pages/techniciens/components/TechnicienFilters.tsx
import { Search, Filter } from "lucide-react";

interface TechnicienFiltersProps {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  filterStatus: 'all' | 'actif' | 'inactif';
  setFilterStatus: (value: 'all' | 'actif' | 'inactif') => void;
  filterSpecialite: string;
  setFilterSpecialite: (value: string) => void;
  sortBy: 'nom' | 'interventions' | 'satisfaction' | 'specialite';
  setSortBy: (value: 'nom' | 'interventions' | 'satisfaction' | 'specialite') => void;
  viewMode: 'list' | 'grid';
  setViewMode: (value: 'list' | 'grid') => void;
}

export const TechnicienFilters = ({
  searchTerm,
  setSearchTerm,
  filterStatus,
  setFilterStatus,
  filterSpecialite,
  setFilterSpecialite,
  sortBy,
  setSortBy,
  viewMode,
  setViewMode,
}: TechnicienFiltersProps) => {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--text-3)", fontSize: 12 }}>
          <Filter size={16} /> Filtrer :
        </div>

        <button onClick={() => setFilterStatus("all")} style={{ padding: "4px 14px", borderRadius: 20, border: `1px solid ${filterStatus === "all" ? "var(--brand)" : "var(--border)"}`, background: filterStatus === "all" ? "var(--brand-light)" : "transparent", color: filterStatus === "all" ? "var(--brand)" : "var(--text-2)", fontSize: 11, fontWeight: filterStatus === "all" ? 600 : 500, cursor: "pointer" }}>
          Tous
        </button>
        <button onClick={() => setFilterStatus("actif")} style={{ padding: "4px 14px", borderRadius: 20, border: `1px solid ${filterStatus === "actif" ? "#2ECC71" : "var(--border)"}`, background: filterStatus === "actif" ? "#2ECC7115" : "transparent", color: filterStatus === "actif" ? "#2ECC71" : "var(--text-2)", fontSize: 11, fontWeight: filterStatus === "actif" ? 600 : 500, cursor: "pointer" }}>
          Actifs
        </button>
        <button onClick={() => setFilterStatus("inactif")} style={{ padding: "4px 14px", borderRadius: 20, border: `1px solid ${filterStatus === "inactif" ? "#E74C3C" : "var(--border)"}`, background: filterStatus === "inactif" ? "#E74C3C15" : "transparent", color: filterStatus === "inactif" ? "#E74C3C" : "var(--text-2)", fontSize: 11, fontWeight: filterStatus === "inactif" ? 600 : 500, cursor: "pointer" }}>
          Inactifs
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <span style={{ fontSize: 11, color: "var(--text-3)" }}>Spécialité :</span>
          <select value={filterSpecialite} onChange={(e) => setFilterSpecialite(e.target.value)} style={{ padding: "4px 28px 4px 12px", borderRadius: 20, border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-1)", fontSize: 11, cursor: "pointer", appearance: "none", backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23666' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`, backgroundRepeat: "no-repeat", backgroundPosition: "right 8px center" }}>
            <option value="all">Toutes</option>
            <option value="mecanique">Mécanique</option>
            <option value="electronique">Électronique</option>
            <option value="carrosserie">Carrosserie</option>
            <option value="diagnostic">Diagnostic</option>
            <option value="generaliste">Généraliste</option>
          </select>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <span style={{ fontSize: 11, color: "var(--text-3)" }}>Trier par :</span>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value as any)} style={{ padding: "4px 28px 4px 12px", borderRadius: 20, border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-1)", fontSize: 11, cursor: "pointer", appearance: "none", backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23666' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`, backgroundRepeat: "no-repeat", backgroundPosition: "right 8px center" }}>
            <option value="nom">Nom</option>
            <option value="interventions">Interventions</option>
            <option value="satisfaction">Satisfaction</option>
            <option value="specialite">Spécialités</option>
          </select>
        </div>
      </div>

      <div style={{ display: "flex", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 12px", borderRadius: "var(--radius-md)", border: "1px solid var(--border)", background: "var(--surface)" }}>
          <Search size={16} style={{ color: "var(--text-3)" }} />
          <input type="text" placeholder="Rechercher..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} style={{ border: "none", background: "transparent", color: "var(--text-1)", fontSize: 12, outline: "none", width: 180 }} />
        </div>

        <button onClick={() => setViewMode("list")} style={{ padding: "6px 10px", borderRadius: "var(--radius-sm)", border: `1px solid ${viewMode === "list" ? "var(--brand)" : "var(--border)"}`, background: viewMode === "list" ? "var(--brand-light)" : "transparent", color: viewMode === "list" ? "var(--brand)" : "var(--text-3)", cursor: "pointer" }}>
          <Wrench size={16} />
        </button>
        <button onClick={() => setViewMode("grid")} style={{ padding: "6px 10px", borderRadius: "var(--radius-sm)", border: `1px solid ${viewMode === "grid" ? "var(--brand)" : "var(--border)"}`, background: viewMode === "grid" ? "var(--brand-light)" : "transparent", color: viewMode === "grid" ? "var(--brand)" : "var(--text-3)", cursor: "pointer" }}>
          <Filter size={16} />
        </button>
      </div>
    </div>
  );
};

// Import manquant
import { Wrench } from "lucide-react";