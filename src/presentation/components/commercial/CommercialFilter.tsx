// src/presentation/pages/commerciaux/components/CommercialFilters.tsx
import { Filter } from "lucide-react";

interface Filters {
  status: 'actif' | 'inactif' | 'all';
}

interface CommercialFiltersProps {
  filters: Filters;
  setFilters: (filters: Filters) => void;
  sortBy: 'nom' | 'ventes' | 'ca' | 'performance'; // ← Correction 1
  setSortBy: (value: 'nom' | 'ventes' | 'ca' | 'performance') => void; // ← Correction 2
}

export const CommercialFilters = ({ 
  filters, 
  setFilters, 
  sortBy, 
  setSortBy 
}: CommercialFiltersProps) => {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--text-3)", fontSize: 12 }}>
        <Filter size={16} />
        Filtrer :
      </div>

      <button
        onClick={() => setFilters({ ...filters, status: "all" })}
        style={{
          padding: "4px 14px",
          borderRadius: 20,
          border: `1px solid ${filters.status === "all" ? "var(--brand)" : "var(--border)"}`,
          background: filters.status === "all" ? "var(--brand-light)" : "transparent",
          color: filters.status === "all" ? "var(--brand)" : "var(--text-2)",
          fontSize: 11,
          fontWeight: filters.status === "all" ? 600 : 500,
          cursor: "pointer",
          transition: "all 0.2s ease",
        }}
      >
        Tous
      </button>
      <button
        onClick={() => setFilters({ ...filters, status: "actif" })}
        style={{
          padding: "4px 14px",
          borderRadius: 20,
          border: `1px solid ${filters.status === "actif" ? "#2ECC71" : "var(--border)"}`,
          background: filters.status === "actif" ? "#2ECC7115" : "transparent",
          color: filters.status === "actif" ? "#2ECC71" : "var(--text-2)",
          fontSize: 11,
          fontWeight: filters.status === "actif" ? 600 : 500,
          cursor: "pointer",
          transition: "all 0.2s ease",
        }}
      >
        Actifs
      </button>
      <button
        onClick={() => setFilters({ ...filters, status: "inactif" })}
        style={{
          padding: "4px 14px",
          borderRadius: 20,
          border: `1px solid ${filters.status === "inactif" ? "#E74C3C" : "var(--border)"}`,
          background: filters.status === "inactif" ? "#E74C3C15" : "transparent",
          color: filters.status === "inactif" ? "#E74C3C" : "var(--text-2)",
          fontSize: 11,
          fontWeight: filters.status === "inactif" ? 600 : 500,
          cursor: "pointer",
          transition: "all 0.2s ease",
        }}
      >
        Inactifs
      </button>

      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
        <span style={{ fontSize: 11, color: "var(--text-3)" }}>Trier par :</span>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as 'nom' | 'ventes' | 'ca' | 'performance')} // ← Correction 3
          style={{
            padding: "4px 28px 4px 12px",
            borderRadius: 20,
            border: "1px solid var(--border)",
            background: "var(--surface)",
            color: "var(--text-1)",
            fontSize: 11,
            cursor: "pointer",
            appearance: "none",
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23666' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "right 8px center",
          }}
        >
          <option value="nom">Nom</option>
          <option value="ventes">Ventes</option>
          <option value="ca">CA</option>
          <option value="performance">Performance</option>
        </select>
      </div>
    </div>
  );
};