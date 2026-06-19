// src/presentation/pages/interventions/components/InterventionFilters.tsx
import { Search, Filter, Download } from "lucide-react";

interface Filters {
  statut: string;
  type: string;
  priorite: string;
  technicien: string;
  client: string;
  dateDebut: string;
  dateFin: string;
}

interface InterventionFiltersProps {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  filters: Filters;
  setFilters: (filters: Filters) => void;
  showFilters: boolean;
  setShowFilters: (value: boolean) => void;
  clearFilters: () => void;
  onRefresh: () => void;
  isLoading?: boolean;
}

export const InterventionFilters = ({
  searchQuery,
  setSearchQuery,
  filters,
  setFilters,
  showFilters,
  setShowFilters,
  clearFilters,
  onRefresh,
  isLoading,
}: InterventionFiltersProps) => {
  const filterCount = Object.values(filters).filter(Boolean).length;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12, background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: "16px 20px" }}>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ flex: 1, minWidth: 200, display: "flex", alignItems: "center", gap: 8, background: "var(--bg)", border: "1px solid var(--border)", borderRadius: 8, padding: "0 12px" }}>
          <Search size={18} color="var(--text-3)" />
          <input type="text" placeholder="Rechercher par immatriculation, type ou technicien..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} style={{ flex: 1, border: "none", background: "transparent", padding: "8px 0", fontSize: 13, color: "var(--text-1)", outline: "none" }} />
          {searchQuery && <button onClick={() => setSearchQuery("")} style={{ background: "none", border: "none", color: "var(--text-3)", cursor: "pointer", padding: 4 }}>✕</button>}
        </div>

        <button onClick={() => setShowFilters(!showFilters)} style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 16px", background: showFilters ? "var(--brand-light)" : "var(--bg)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 13, fontWeight: 500, color: showFilters ? "var(--brand)" : "var(--text-2)", cursor: "pointer" }}>
          <Filter size={16} /> Filtres
          {filterCount > 0 && <span style={{ background: "var(--brand)", color: "white", borderRadius: "50%", width: 18, height: 18, fontSize: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>{filterCount}</span>}
        </button>

        <button onClick={onRefresh} style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 16px", background: "var(--bg)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 13, fontWeight: 500, color: "var(--text-2)", cursor: "pointer" }}>
          <Download size={16} /> Exporter
        </button>
      </div>

      {showFilters && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, paddingTop: 12, borderTop: "1px solid var(--border)" }}>
          <select value={filters.statut} onChange={(e) => setFilters({ ...filters, statut: e.target.value })} style={{ padding: "6px 12px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text-1)", fontSize: 12, outline: "none", minWidth: 120 }}>
            <option value="">Tous statuts</option>
            <option value="nouvelle">Nouvelle</option>
            <option value="en_traitement">En traitement</option>
            <option value="terminee">Terminée</option>
            <option value="annulee">Annulée</option>
          </select>

          <select value={filters.type} onChange={(e) => setFilters({ ...filters, type: e.target.value })} style={{ padding: "6px 12px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text-1)", fontSize: 12, outline: "none", minWidth: 120 }}>
            <option value="">Tous types</option>
            <option value="maintenance">Maintenance</option>
            <option value="reparation">Réparation</option>
            <option value="revision">Révision</option>
            <option value="urgence">Urgence</option>
          </select>

          <select value={filters.priorite} onChange={(e) => setFilters({ ...filters, priorite: e.target.value })} style={{ padding: "6px 12px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text-1)", fontSize: 12, outline: "none", minWidth: 120 }}>
            <option value="">Toutes priorités</option>
            <option value="basse">Basse</option>
            <option value="moyenne">Moyenne</option>
            <option value="haute">Haute</option>
          </select>

          <input type="text" placeholder="Technicien..." value={filters.technicien} onChange={(e) => setFilters({ ...filters, technicien: e.target.value })} style={{ padding: "6px 12px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text-1)", fontSize: 12, outline: "none", minWidth: 120 }} />
          <input type="text" placeholder="Client..." value={filters.client} onChange={(e) => setFilters({ ...filters, client: e.target.value })} style={{ padding: "6px 12px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text-1)", fontSize: 12, outline: "none", minWidth: 120 }} />

          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <input type="date" value={filters.dateDebut} onChange={(e) => setFilters({ ...filters, dateDebut: e.target.value })} style={{ padding: "6px 12px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text-1)", fontSize: 12, outline: "none", minWidth: 130 }} />
            <span style={{ color: "var(--text-3)" }}>à</span>
            <input type="date" value={filters.dateFin} onChange={(e) => setFilters({ ...filters, dateFin: e.target.value })} style={{ padding: "6px 12px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text-1)", fontSize: 12, outline: "none", minWidth: 130 }} />
          </div>

          {filterCount > 0 && <button onClick={clearFilters} style={{ padding: "6px 12px", borderRadius: 6, border: "none", background: "var(--danger-light)", color: "var(--danger)", fontSize: 12, fontWeight: 500, cursor: "pointer" }}>Effacer les filtres</button>}
        </div>
      )}
    </div>
  );
};