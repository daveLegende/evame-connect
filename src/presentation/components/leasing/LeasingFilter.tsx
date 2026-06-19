// src/presentation/pages/leasing/components/LeasingFilters.tsx
import { Search, Filter, Download, X } from "lucide-react";

interface Filters {
  statut: string;
  frequence: string;
  client: string;
  moto: string;
  montantMin: string;
  montantMax: string;
}

interface LeasingFiltersProps {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  filters: Filters;
  setFilters: (filters: Filters) => void;
  showFilters: boolean;
  setShowFilters: (value: boolean) => void;
  clearFilters: () => void;
  isLoading?: boolean;
  onRefresh?: () => void;
}

export const LeasingFilters = ({
  searchQuery,
  setSearchQuery,
  filters,
  setFilters,
  showFilters,
  setShowFilters,
  clearFilters,
  isLoading,
  onRefresh,
}: LeasingFiltersProps) => {
  const filterCount = Object.values(filters).filter(Boolean).length;

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      gap: 12,
      background: "var(--surface)",
      border: "1px solid var(--border)",
      borderRadius: 12,
      padding: "16px 20px",
    }}>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{
          flex: 1,
          minWidth: 200,
          display: "flex",
          alignItems: "center",
          gap: 8,
          background: "var(--bg)",
          border: "1px solid var(--border)",
          borderRadius: 8,
          padding: "0 12px",
        }}>
          <Search size={18} color="var(--text-3)" />
          <input
            type="text"
            placeholder="Rechercher client, moto ou téléphone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              flex: 1,
              border: "none",
              background: "transparent",
              padding: "8px 0",
              fontSize: 13,
              color: "var(--text-1)",
              outline: "none",
            }}
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery("")} style={{ background: "none", border: "none", color: "var(--text-3)", cursor: "pointer", padding: 4 }}>
              <X size={16} />
            </button>
          )}
        </div>

        <button
          onClick={() => setShowFilters(!showFilters)}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            padding: "8px 16px",
            background: showFilters ? "var(--brand-light)" : "var(--bg)",
            border: "1px solid var(--border)",
            borderRadius: 8,
            fontSize: 13,
            fontWeight: 500,
            color: showFilters ? "var(--brand)" : "var(--text-2)",
            cursor: "pointer",
          }}
        >
          <Filter size={16} />
          Filtres
          {filterCount > 0 && (
            <span style={{
              background: "var(--brand)",
              color: "white",
              borderRadius: "50%",
              width: 18,
              height: 18,
              fontSize: 10,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}>{filterCount}</span>
          )}
        </button>

        <button
          onClick={onRefresh}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            padding: "8px 16px",
            background: "var(--bg)",
            border: "1px solid var(--border)",
            borderRadius: 8,
            fontSize: 13,
            fontWeight: 500,
            color: "var(--text-2)",
            cursor: "pointer",
          }}
        >
          <Download size={16} />
          Exporter
        </button>
      </div>

      {showFilters && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, paddingTop: 12, borderTop: "1px solid var(--border)" }}>
          <select
            value={filters.statut}
            onChange={(e) => setFilters({ ...filters, statut: e.target.value })}
            style={{ padding: "6px 12px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text-1)", fontSize: 12, minWidth: 120 }}
          >
            <option value="">Tous statuts</option>
            <option value="actif">Actif</option>
            <option value="en_retard">En retard</option>
            <option value="termine">Terminé</option>
            <option value="resilie">Résilié</option>
          </select>

          <select
            value={filters.frequence}
            onChange={(e) => setFilters({ ...filters, frequence: e.target.value })}
            style={{ padding: "6px 12px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text-1)", fontSize: 12, minWidth: 120 }}
          >
            <option value="">Toutes fréquences</option>
            <option value="journalier">Journalier</option>
            <option value="hebdomadaire">Hebdomadaire</option>
            <option value="mensuel">Mensuel</option>
          </select>

          <input
            type="text"
            placeholder="Nom client..."
            value={filters.client}
            onChange={(e) => setFilters({ ...filters, client: e.target.value })}
            style={{ padding: "6px 12px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text-1)", fontSize: 12, minWidth: 120 }}
          />

          <input
            type="text"
            placeholder="Modèle moto..."
            value={filters.moto}
            onChange={(e) => setFilters({ ...filters, moto: e.target.value })}
            style={{ padding: "6px 12px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text-1)", fontSize: 12, minWidth: 120 }}
          />

          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <input
              type="number"
              placeholder="Montant min"
              value={filters.montantMin}
              onChange={(e) => setFilters({ ...filters, montantMin: e.target.value })}
              style={{ padding: "6px 12px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text-1)", fontSize: 12, width: 100 }}
            />
            <span style={{ color: "var(--text-3)" }}>à</span>
            <input
              type="number"
              placeholder="Montant max"
              value={filters.montantMax}
              onChange={(e) => setFilters({ ...filters, montantMax: e.target.value })}
              style={{ padding: "6px 12px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text-1)", fontSize: 12, width: 100 }}
            />
          </div>

          {filterCount > 0 && (
            <button
              onClick={clearFilters}
              style={{ padding: "6px 12px", borderRadius: 6, border: "none", background: "var(--danger-light)", color: "var(--danger)", fontSize: 12, fontWeight: 500, cursor: "pointer" }}
            >
              Effacer les filtres
            </button>
          )}
        </div>
      )}
    </div>
  );
};