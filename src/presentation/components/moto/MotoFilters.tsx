// src/presentation/pages/motos/components/MotoFilters.tsx
import { Filter } from "lucide-react";

interface Filters {
  category: string;
  disponible: 'true' | 'false' | '';
  prixMin: string;
  prixMax: string;
  marque: string;
}

interface MotoFiltersProps {
  filters: Filters;
  setFilters: (filters: Filters) => void;
  onClear: () => void;
}

export const MotoFilters = ({ filters, setFilters, onClear }: MotoFiltersProps) => {
  const hasFilters = filters.category || filters.disponible || filters.prixMin || filters.prixMax || filters.marque;

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12, paddingTop: 12, borderTop: "1px solid var(--border)" }}>
      <select
        value={filters.category}
        onChange={(e) => setFilters({ ...filters, category: e.target.value })}
        style={{
          padding: "6px 12px",
          borderRadius: 6,
          border: "1px solid var(--border)",
          background: "var(--bg)",
          color: "var(--text-1)",
          fontSize: 12,
          outline: "none",
          minWidth: 120,
        }}
      >
        <option value="">Toutes catégories</option>
        <option value="city">City</option>
        <option value="sport">Sport</option>
        <option value="cargo">Cargo</option>
        <option value="agri">Agri</option>
        <option value="elite">Elite</option>
        <option value="eco">Eco</option>
      </select>

      <select
        value={filters.disponible}
        onChange={(e) => setFilters({ ...filters, disponible: e.target.value as any })}
        style={{
          padding: "6px 12px",
          borderRadius: 6,
          border: "1px solid var(--border)",
          background: "var(--bg)",
          color: "var(--text-1)",
          fontSize: 12,
          outline: "none",
          minWidth: 120,
        }}
      >
        <option value="">Tous statuts</option>
        <option value="true">Disponible</option>
        <option value="false">Indisponible</option>
      </select>

      <input
        type="text"
        placeholder="Marque..."
        value={filters.marque}
        onChange={(e) => setFilters({ ...filters, marque: e.target.value })}
        style={{
          padding: "6px 12px",
          borderRadius: 6,
          border: "1px solid var(--border)",
          background: "var(--bg)",
          color: "var(--text-1)",
          fontSize: 12,
          outline: "none",
          minWidth: 120,
        }}
      />

      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <input
          type="number"
          placeholder="Prix min"
          value={filters.prixMin}
          onChange={(e) => setFilters({ ...filters, prixMin: e.target.value })}
          style={{
            padding: "6px 12px",
            borderRadius: 6,
            border: "1px solid var(--border)",
            background: "var(--bg)",
            color: "var(--text-1)",
            fontSize: 12,
            outline: "none",
            width: 100,
          }}
        />
        <span style={{ color: "var(--text-3)" }}>à</span>
        <input
          type="number"
          placeholder="Prix max"
          value={filters.prixMax}
          onChange={(e) => setFilters({ ...filters, prixMax: e.target.value })}
          style={{
            padding: "6px 12px",
            borderRadius: 6,
            border: "1px solid var(--border)",
            background: "var(--bg)",
            color: "var(--text-1)",
            fontSize: 12,
            outline: "none",
            width: 100,
          }}
        />
      </div>

      {hasFilters && (
        <button
          onClick={onClear}
          style={{
            padding: "6px 12px",
            borderRadius: 6,
            border: "none",
            background: "var(--danger-light)",
            color: "var(--danger)",
            fontSize: 12,
            fontWeight: 500,
            cursor: "pointer",
          }}
        >
          Effacer les filtres
        </button>
      )}
    </div>
  );
};