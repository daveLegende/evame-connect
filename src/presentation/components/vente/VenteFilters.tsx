// src/presentation/pages/ventes/components/VenteFilters.tsx
import { Search, Filter, Download } from "lucide-react";
import { StatutVente, ModeAchat, ModePaiement } from "@/domain/models/Vente";

interface Filters {
  statut: StatutVente | '';
  modeAchat: ModeAchat | '';
  modePaiement: ModePaiement | '';
  commercial: string;
  client: string;
  dateDebut: string;
  dateFin: string;
  montantMin: string;
  montantMax: string;
}

interface VenteFiltersProps {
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

export const VenteFilters = ({
  searchQuery,
  setSearchQuery,
  filters,
  setFilters,
  showFilters,
  setShowFilters,
  clearFilters,
  onRefresh,
  isLoading,
}: VenteFiltersProps) => {
  const filterCount = Object.values(filters).filter(Boolean).length;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12, background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: "16px 20px" }}>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ flex: 1, minWidth: 200, display: "flex", alignItems: "center", gap: 8, background: "var(--bg)", border: "1px solid var(--border)", borderRadius: 8, padding: "0 12px" }}>
          <Search size={18} color="var(--text-3)" />
          <input type="text" placeholder="Rechercher client, commercial ou statut..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} style={{ flex: 1, border: "none", background: "transparent", padding: "8px 0", fontSize: 13, color: "var(--text-1)", outline: "none" }} />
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
          <select value={filters.statut} onChange={(e) => setFilters({ ...filters, statut: e.target.value as StatutVente | '' })} style={{ padding: "6px 12px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text-1)", fontSize: 12, outline: "none", minWidth: 120 }}>
            <option value="">Tous statuts</option>
            <option value="payee">Payée</option>
            <option value="en_attente">En attente</option>
            <option value="en_leasing">En leasing</option>
            <option value="annulee">Annulée</option>
          </select>

          <select value={filters.modeAchat} onChange={(e) => setFilters({ ...filters, modeAchat: e.target.value as ModeAchat | '' })} style={{ padding: "6px 12px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text-1)", fontSize: 12, outline: "none", minWidth: 120 }}>
            <option value="">Tous modes achat</option>
            <option value="comptant">Comptant</option>
            <option value="leasing">Leasing</option>
          </select>

          <select value={filters.modePaiement} onChange={(e) => setFilters({ ...filters, modePaiement: e.target.value as ModePaiement | '' })} style={{ padding: "6px 12px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text-1)", fontSize: 12, outline: "none", minWidth: 120 }}>
            <option value="">Tous modes paiement</option>
            <option value="especes">Espèces</option>
            <option value="virement">Virement</option>
            <option value="mobile_money">Mobile Money</option>
            <option value="cheque">Chèque</option>
          </select>

          <input type="text" placeholder="Commercial..." value={filters.commercial} onChange={(e) => setFilters({ ...filters, commercial: e.target.value })} style={{ padding: "6px 12px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text-1)", fontSize: 12, outline: "none", minWidth: 120 }} />
          <input type="text" placeholder="Client..." value={filters.client} onChange={(e) => setFilters({ ...filters, client: e.target.value })} style={{ padding: "6px 12px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text-1)", fontSize: 12, outline: "none", minWidth: 120 }} />

          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <input type="date" value={filters.dateDebut} onChange={(e) => setFilters({ ...filters, dateDebut: e.target.value })} style={{ padding: "6px 12px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text-1)", fontSize: 12, outline: "none", minWidth: 130 }} />
            <span style={{ color: "var(--text-3)" }}>à</span>
            <input type="date" value={filters.dateFin} onChange={(e) => setFilters({ ...filters, dateFin: e.target.value })} style={{ padding: "6px 12px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text-1)", fontSize: 12, outline: "none", minWidth: 130 }} />
          </div>

          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <input type="number" placeholder="Montant min" value={filters.montantMin} onChange={(e) => setFilters({ ...filters, montantMin: e.target.value })} style={{ padding: "6px 12px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text-1)", fontSize: 12, outline: "none", width: 100 }} />
            <span style={{ color: "var(--text-3)" }}>à</span>
            <input type="number" placeholder="Montant max" value={filters.montantMax} onChange={(e) => setFilters({ ...filters, montantMax: e.target.value })} style={{ padding: "6px 12px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text-1)", fontSize: 12, outline: "none", width: 100 }} />
          </div>

          {filterCount > 0 && <button onClick={clearFilters} style={{ padding: "6px 12px", borderRadius: 6, border: "none", background: "var(--danger-light)", color: "var(--danger)", fontSize: 12, fontWeight: 500, cursor: "pointer" }}>Effacer les filtres</button>}
        </div>
      )}
    </div>
  );
};