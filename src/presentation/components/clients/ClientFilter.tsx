// src/presentation/pages/clients/components/ClientFilters.tsx
import { useState } from "react";

interface Filters {
  type: 'particulier' | 'entreprise' | '';
  status: 'actif' | 'inactif' | '';
  ville: string;
}

interface ClientFiltersProps {
  filters: Filters;
  setFilters: (filters: Filters) => void;
  onClear: () => void;
}

export const ClientFilters = ({ filters, setFilters, onClear }: ClientFiltersProps) => {
  const hasFilters = filters.type || filters.status || filters.ville;

  return (
    <div style={{
      display: "flex",
      flexWrap: "wrap",
      gap: 12,
      paddingTop: 12,
      borderTop: "1px solid var(--border)",
    }}>
      <select
        value={filters.type}
        onChange={(e) => setFilters({ ...filters, type: e.target.value as any })}
        style={{
          padding: "6px 12px",
          borderRadius: 6,
          border: "1px solid var(--border)",
          background: "var(--bg)",
          color: "var(--text-1)",
          fontSize: 12,
          outline: "none",
        }}
      >
        <option value="">Tous les types</option>
        <option value="particulier">Particulier</option>
        <option value="entreprise">Entreprise</option>
      </select>

      <select
        value={filters.status}
        onChange={(e) => setFilters({ ...filters, status: e.target.value as any })}
        style={{
          padding: "6px 12px",
          borderRadius: 6,
          border: "1px solid var(--border)",
          background: "var(--bg)",
          color: "var(--text-1)",
          fontSize: 12,
          outline: "none",
        }}
      >
        <option value="">Tous les statuts</option>
        <option value="actif">Actif</option>
        <option value="inactif">Inactif</option>
      </select>

      <input
        type="text"
        placeholder="Filtrer par ville..."
        value={filters.ville}
        onChange={(e) => setFilters({ ...filters, ville: e.target.value })}
        style={{
          padding: "6px 12px",
          borderRadius: 6,
          border: "1px solid var(--border)",
          background: "var(--bg)",
          color: "var(--text-1)",
          fontSize: 12,
          outline: "none",
          minWidth: 150,
        }}
      />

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