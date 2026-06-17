// src/presentation/pages/motos/MotosPage.tsx
import { useEffect, useState, useMemo } from "react";
import {
  Search,
  Plus,
  Filter,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Bike,
  Tag,
  Package,
  CheckCircle,
  XCircle,
  Eye,
  Edit,
  Trash2,
  Download,
  RefreshCw,
  ShoppingCart,
  TrendingUp,
  AlertTriangle,
  Grid,
  List,
  Calendar,
  Gauge,
} from "lucide-react";
import { useMotoStore } from "@/presentation/stores/motoStore";
import { Moto } from "@/domain/models/Moto";

// ─── Composants ──────────────────────────────────────────────────────────────

const StatusBadge = ({ disponible, stock }: { disponible: boolean; stock: number }) => {
  if (!disponible || stock === 0) {
    return (
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 4,
          padding: "4px 12px",
          borderRadius: 20,
          fontSize: 11,
          fontWeight: 600,
          background: "var(--danger-light)",
          color: "var(--danger)",
        }}
      >
        <XCircle size={12} />
        Indisponible
      </span>
    );
  }
  if (stock <= 3) {
    return (
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 4,
          padding: "4px 12px",
          borderRadius: 20,
          fontSize: 11,
          fontWeight: 600,
          background: "var(--warning-light)",
          color: "var(--warning)",
        }}
      >
        <AlertTriangle size={12} />
        Stock faible ({stock})
      </span>
    );
  }
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        padding: "4px 12px",
        borderRadius: 20,
        fontSize: 11,
        fontWeight: 600,
        background: "var(--success-light)",
        color: "var(--success)",
      }}
    >
      <CheckCircle size={12} />
      Disponible ({stock})
    </span>
  );
};

const CategoryBadge = ({ category }: { category?: string }) => {
  const colors: Record<string, { bg: string; color: string; label: string }> = {
    city: { bg: "var(--brand-light)", color: "var(--brand)", label: "City" },
    sport: { bg: "#FEE2E2", color: "#DC2626", label: "Sport" },
    cargo: { bg: "#FEF3C7", color: "#D97706", label: "Cargo" },
    agri: { bg: "#D1FAE5", color: "#059669", label: "Agri" },
    elite: { bg: "#EDE9FE", color: "#7C3AED", label: "Elite" },
    eco: { bg: "#D1FAE5", color: "#059669", label: "Eco" },
  };

  const style = category ? colors[category] : colors.city;

  return (
    <span
      style={{
        display: "inline-flex",
        padding: "2px 10px",
        borderRadius: 12,
        fontSize: 10,
        fontWeight: 600,
        background: style.bg,
        color: style.color,
      }}
    >
      {style.label}
    </span>
  );
};

const formatPrice = (price: number) => {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "XOF",
    maximumFractionDigits: 0,
  }).format(price);
};

// ─── Page principale ──────────────────────────────────────────────────────────

export function MotosPage() {
  const { motos, filtered, isLoading, error, searchQuery, fetchMotos, search } =
    useMotoStore();

  // État local
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [selectedMoto, setSelectedMoto] = useState<Moto | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');
  const [filters, setFilters] = useState({
    category: '' as string,
    disponible: '' as 'true' | 'false' | '',
    prixMin: '',
    prixMax: '',
    marque: '',
  });

  // Chargement initial
  useEffect(() => {
    fetchMotos();
  }, []);

  // Réinitialiser la page quand les filtres changent
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, filters]);

  // Filtrage avancé
  const filteredMotos = useMemo(() => {
    let result = filtered;

    if (filters.category) {
      result = result.filter((m) => m.categorie === filters.category);
    }
    if (filters.disponible !== '') {
      const isAvailable = filters.disponible === 'true';
      result = result.filter((m) => m.disponible === isAvailable && m.stock > 0);
    }
    if (filters.prixMin) {
      result = result.filter((m) => m.prix >= Number(filters.prixMin));
    }
    if (filters.prixMax) {
      result = result.filter((m) => m.prix <= Number(filters.prixMax));
    }
    if (filters.marque) {
      result = result.filter((m) =>
        m.marque.toLowerCase().includes(filters.marque.toLowerCase())
      );
    }

    return result;
  }, [filtered, filters]);

  // Pagination
  const totalItems = filteredMotos.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const currentItems = filteredMotos.slice(startIndex, endIndex);

  // Statistiques
  const stats = useMemo(() => {
    const total = motos.length;
    const disponibles = motos.filter((m) => m.disponible && m.stock > 0).length;
    const stockTotal = motos.reduce((sum, m) => sum + m.stock, 0);
    const stockFaible = motos.filter((m) => m.stock > 0 && m.stock <= 3).length;
    const categories = new Set(motos.map((m) => m.categorie)).size;
    return { total, disponibles, stockTotal, stockFaible, categories };
  }, [motos]);

  // Actions
  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handleItemsPerPageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setItemsPerPage(Number(e.target.value));
    setCurrentPage(1);
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    search(e.target.value);
  };

  const clearFilters = () => {
    setFilters({ category: '', disponible: '', prixMin: '', prixMax: '', marque: '' });
    setShowFilters(false);
  };

  // ─── Rendu ──────────────────────────────────────────────────────────────────

  if (isLoading && motos.length === 0) {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "60vh",
          gap: 16,
        }}
      >
        <RefreshCw size={32} className="animate-spin" style={{ color: "var(--brand)" }} />
        <p style={{ color: "var(--text-2)" }}>Chargement des motos...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "60vh",
          gap: 16,
          padding: 24,
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 48, marginBottom: 8 }}>🏍️</div>
        <h2 style={{ color: "var(--text-1)" }}>Erreur de chargement</h2>
        <p style={{ color: "var(--text-2)", maxWidth: 400 }}>{error}</p>
        <button
          onClick={fetchMotos}
          style={{
            background: "var(--brand)",
            color: "white",
            border: "none",
            borderRadius: 8,
            padding: "10px 24px",
            fontWeight: 600,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <RefreshCw size={16} />
          Réessayer
        </button>
      </div>
    );
  }

  return (
    <div
      style={{
        padding: "24px 28px",
        maxWidth: 1400,
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        gap: 24,
      }}
    >
      {/* ─── En-tête ─── */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: "var(--text-1)", margin: 0 }}>
            Catalogue Motos
          </h1>
          <p style={{ fontSize: 13, color: "var(--text-3)", margin: "4px 0 0" }}>
            Gérez votre catalogue de motos
          </p>
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button
            onClick={() => fetchMotos()}
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: 8,
              padding: "8px 16px",
              fontSize: 13,
              fontWeight: 500,
              color: "var(--text-2)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 6,
              transition: "all 0.2s",
            }}
          >
            <RefreshCw size={16} className={isLoading ? "animate-spin" : ""} />
            Actualiser
          </button>
          <button
            style={{
              background: "var(--brand)",
              color: "white",
              border: "none",
              borderRadius: 8,
              padding: "8px 20px",
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 8,
              transition: "all 0.2s",
            }}
          >
            <Plus size={18} />
            Nouvelle moto
          </button>
        </div>
      </div>

      {/* ─── Statistiques ─── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
          gap: 12,
        }}
      >
        {[
          { label: "Total modèles", value: stats.total, icon: <Bike size={18} />, color: "var(--brand)" },
          { label: "Disponibles", value: stats.disponibles, icon: <CheckCircle size={18} />, color: "var(--success)" },
          { label: "Stock total", value: stats.stockTotal, icon: <Package size={18} />, color: "var(--warning)" },
          { label: "Stock faible", value: stats.stockFaible, icon: <AlertTriangle size={18} />, color: "var(--danger)" },
          { label: "Catégories", value: stats.categories, icon: <Grid size={18} />, color: "var(--purple)" },
        ].map((stat, index) => (
          <div
            key={index}
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: 12,
              padding: "14px 18px",
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                background: `${stat.color}18`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: stat.color,
              }}
            >
              {stat.icon}
            </div>
            <div>
              <p style={{ fontSize: 18, fontWeight: 700, color: "var(--text-1)", margin: 0 }}>
                {stat.value}
              </p>
              <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ─── Barre de recherche et filtres ─── */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 12,
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: 12,
          padding: "16px 20px",
        }}
      >
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
          {/* Recherche */}
          <div
            style={{
              flex: 1,
              minWidth: 200,
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: "var(--bg)",
              border: "1px solid var(--border)",
              borderRadius: 8,
              padding: "0 12px",
              transition: "all 0.2s",
            }}
          >
            <Search size={18} color="var(--text-3)" />
            <input
              type="text"
              placeholder="Rechercher un modèle..."
              value={searchQuery}
              onChange={handleSearch}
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
              <button
                onClick={() => search("")}
                style={{
                  background: "none",
                  border: "none",
                  color: "var(--text-3)",
                  cursor: "pointer",
                  padding: 4,
                }}
              >
                ✕
              </button>
            )}
          </div>

          {/* Boutons vue */}
          <div
            style={{
              display: "flex",
              borderRadius: 8,
              border: "1px solid var(--border)",
              overflow: "hidden",
            }}
          >
            <button
              onClick={() => setViewMode('table')}
              style={{
                padding: "6px 12px",
                background: viewMode === 'table' ? "var(--brand-light)" : "transparent",
                border: "none",
                color: viewMode === 'table' ? "var(--brand)" : "var(--text-2)",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              <List size={16} />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              style={{
                padding: "6px 12px",
                background: viewMode === 'grid' ? "var(--brand-light)" : "transparent",
                border: "none",
                color: viewMode === 'grid' ? "var(--brand)" : "var(--text-2)",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              <Grid size={16} />
            </button>
          </div>

          {/* Bouton Filtres */}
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
              transition: "all 0.2s",
            }}
          >
            <Filter size={16} />
            Filtres
            {Object.values(filters).filter(Boolean).length > 0 && (
              <span
                style={{
                  background: "var(--brand)",
                  color: "white",
                  borderRadius: "50%",
                  width: 18,
                  height: 18,
                  fontSize: 10,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {Object.values(filters).filter(Boolean).length}
              </span>
            )}
          </button>

          {/* Export */}
          <button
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
              transition: "all 0.2s",
            }}
          >
            <Download size={16} />
            Exporter
          </button>
        </div>

        {/* Filtres avancés */}
        {showFilters && (
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 12,
              paddingTop: 12,
              borderTop: "1px solid var(--border)",
            }}
          >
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

            {(filters.category || filters.disponible || filters.prixMin || filters.prixMax || filters.marque) && (
              <button
                onClick={clearFilters}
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
        )}
      </div>

      {/* ─── Affichage ─── */}
      {viewMode === 'table' ? (
        // Vue Tableau
        <div
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: 12,
            overflow: "hidden",
          }}
        >
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ background: "var(--bg)", borderBottom: "1px solid var(--border)" }}>
                  <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em", width: 60 }}>
                    Image
                  </th>
                  <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                    Modèle
                  </th>
                  <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                    Détails
                  </th>
                  <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                    Prix
                  </th>
                  <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                    Stock
                  </th>
                  <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                    Statut
                  </th>
                  <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {currentItems.length === 0 ? (
                  <tr>
                    <td colSpan={7} style={{ padding: "48px 16px", textAlign: "center", color: "var(--text-3)" }}>
                      <div style={{ fontSize: 40, marginBottom: 8 }}>🏍️</div>
                      <p style={{ fontSize: 14, margin: 0 }}>Aucune moto trouvée</p>
                      <p style={{ fontSize: 12, margin: "4px 0 0" }}>
                        {searchQuery || filters.category || filters.disponible
                          ? "Essayez de modifier vos filtres"
                          : "Commencez par ajouter une nouvelle moto"}
                      </p>
                    </td>
                  </tr>
                ) : (
                  currentItems.map((moto, index) => (
                    <tr
                      key={moto.id}
                      style={{
                        borderBottom:
                          index < currentItems.length - 1 ? "1px solid var(--border)" : "none",
                        transition: "background 0.15s",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "var(--bg)")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                    >
                      {/* Image */}
                      <td style={{ padding: "12px 16px" }}>
                        <div
                          style={{
                            width: 48,
                            height: 48,
                            borderRadius: 8,
                            overflow: "hidden",
                            background: "var(--bg)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          {moto.image ? (
                            <img
                              src={moto.image}
                              alt={moto.modele}
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                              }}
                              onError={(e) => {
                                (e.target as HTMLImageElement).src =
                                  "https://via.placeholder.com/48x48/4F6CF7/FFFFFF?text=🏍️";
                              }}
                            />
                          ) : (
                            <Bike size={24} color="var(--text-3)" />
                          )}
                        </div>
                      </td>

                      {/* Modèle */}
                      <td style={{ padding: "12px 16px" }}>
                        <div>
                          <div style={{ fontWeight: 600, color: "var(--text-1)" }}>
                            {moto.modele}
                          </div>
                          <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 2 }}>
                            {moto.marque}
                          </div>
                        </div>
                      </td>

                      {/* Détails */}
                      <td style={{ padding: "12px 16px" }}>
                        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: "var(--text-1)" }}>
                            <Gauge size={13} color="var(--text-3)" />
                            {moto.cylindree || "N/A"} cc
                          </div>
                          <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: "var(--text-1)" }}>
                            <Tag size={13} color="var(--text-3)" />
                            {moto.couleur}
                          </div>
                        </div>
                      </td>

                      {/* Prix */}
                      <td style={{ padding: "12px 16px", textAlign: "center" }}>
                        <div>
                          <div style={{ fontWeight: 700, color: "var(--text-1)" }}>
                            {formatPrice(moto.prix)}
                          </div>
                          {moto.prixLeasingJour && (
                            <div style={{ fontSize: 10, color: "var(--text-3)" }}>
                              {formatPrice(moto.prixLeasingJour)}/jour
                            </div>
                          )}
                        </div>
                      </td>

                      {/* Stock */}
                      <td style={{ padding: "12px 16px", textAlign: "center" }}>
                        <span
                          style={{
                            fontWeight: 600,
                            color: moto.stock <= 3 && moto.stock > 0 ? "var(--warning)" : "var(--text-1)",
                          }}
                        >
                          {moto.stock}
                        </span>
                      </td>

                      {/* Statut */}
                      <td style={{ padding: "12px 16px", textAlign: "center" }}>
                        <StatusBadge disponible={moto.disponible} stock={moto.stock} />
                      </td>

                      {/* Actions */}
                      <td style={{ padding: "12px 16px", textAlign: "center" }}>
                        <div style={{ display: "flex", gap: 4, justifyContent: "center" }}>
                          <button
                            onClick={() => setSelectedMoto(moto)}
                            style={{
                              padding: 6,
                              borderRadius: 6,
                              border: "none",
                              background: "transparent",
                              color: "var(--text-3)",
                              cursor: "pointer",
                              transition: "all 0.2s",
                            }}
                            title="Voir"
                          >
                            <Eye size={16} />
                          </button>
                          <button
                            style={{
                              padding: 6,
                              borderRadius: 6,
                              border: "none",
                              background: "transparent",
                              color: "var(--text-3)",
                              cursor: "pointer",
                              transition: "all 0.2s",
                            }}
                            title="Modifier"
                          >
                            <Edit size={16} />
                          </button>
                          <button
                            style={{
                              padding: 6,
                              borderRadius: 6,
                              border: "none",
                              background: "transparent",
                              color: "var(--danger)",
                              cursor: "pointer",
                              transition: "all 0.2s",
                            }}
                            title="Supprimer"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalItems > 0 && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 12,
                padding: "12px 16px",
                borderTop: "1px solid var(--border)",
                background: "var(--bg)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 13, color: "var(--text-2)" }}>
                <span>
                  {startIndex + 1} - {endIndex} sur {totalItems}
                </span>
                <select
                  value={itemsPerPage}
                  onChange={handleItemsPerPageChange}
                  style={{
                    padding: "4px 8px",
                    borderRadius: 6,
                    border: "1px solid var(--border)",
                    background: "var(--surface)",
                    color: "var(--text-1)",
                    fontSize: 12,
                    outline: "none",
                  }}
                >
                  {[10, 20, 30, 50].map((n) => (
                    <option key={n} value={n}>
                      {n} par page
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ display: "flex", gap: 4 }}>
                <button
                  onClick={() => handlePageChange(1)}
                  disabled={currentPage === 1}
                  style={{
                    padding: "6px 10px",
                    borderRadius: 6,
                    border: "1px solid var(--border)",
                    background: "var(--surface)",
                    color: currentPage === 1 ? "var(--text-3)" : "var(--text-1)",
                    cursor: currentPage === 1 ? "not-allowed" : "pointer",
                    transition: "all 0.2s",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <ChevronsLeft size={16} />
                </button>
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  style={{
                    padding: "6px 10px",
                    borderRadius: 6,
                    border: "1px solid var(--border)",
                    background: "var(--surface)",
                    color: currentPage === 1 ? "var(--text-3)" : "var(--text-1)",
                    cursor: currentPage === 1 ? "not-allowed" : "pointer",
                    transition: "all 0.2s",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <ChevronLeft size={16} />
                </button>

                <div style={{ display: "flex", gap: 4 }}>
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    let pageNum;
                    if (totalPages <= 5) {
                      pageNum = i + 1;
                    } else if (currentPage <= 3) {
                      pageNum = i + 1;
                    } else if (currentPage >= totalPages - 2) {
                      pageNum = totalPages - 4 + i;
                    } else {
                      pageNum = currentPage - 2 + i;
                    }
                    return (
                      <button
                        key={pageNum}
                        onClick={() => handlePageChange(pageNum)}
                        style={{
                          padding: "6px 12px",
                          borderRadius: 6,
                          border: currentPage === pageNum ? "2px solid var(--brand)" : "1px solid var(--border)",
                          background: currentPage === pageNum ? "var(--brand-light)" : "var(--surface)",
                          color: currentPage === pageNum ? "var(--brand)" : "var(--text-1)",
                          fontWeight: currentPage === pageNum ? 700 : 500,
                          cursor: "pointer",
                          transition: "all 0.2s",
                          minWidth: 36,
                        }}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  style={{
                    padding: "6px 10px",
                    borderRadius: 6,
                    border: "1px solid var(--border)",
                    background: "var(--surface)",
                    color: currentPage === totalPages ? "var(--text-3)" : "var(--text-1)",
                    cursor: currentPage === totalPages ? "not-allowed" : "pointer",
                    transition: "all 0.2s",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <ChevronRight size={16} />
                </button>
                <button
                  onClick={() => handlePageChange(totalPages)}
                  disabled={currentPage === totalPages}
                  style={{
                    padding: "6px 10px",
                    borderRadius: 6,
                    border: "1px solid var(--border)",
                    background: "var(--surface)",
                    color: currentPage === totalPages ? "var(--text-3)" : "var(--text-1)",
                    cursor: currentPage === totalPages ? "not-allowed" : "pointer",
                    transition: "all 0.2s",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <ChevronsRight size={16} />
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        // Vue Grille
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
            gap: 16,
          }}
        >
          {currentItems.length === 0 ? (
            <div
              style={{
                gridColumn: "1 / -1",
                textAlign: "center",
                padding: "48px 16px",
                color: "var(--text-3)",
              }}
            >
              <div style={{ fontSize: 40, marginBottom: 8 }}>🏍️</div>
              <p style={{ fontSize: 14, margin: 0 }}>Aucune moto trouvée</p>
            </div>
          ) : (
            currentItems.map((moto) => (
              <div
                key={moto.id}
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: 12,
                  overflow: "hidden",
                  transition: "all 0.2s",
                  cursor: "pointer",
                }}
                onClick={() => setSelectedMoto(moto)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                {/* Image */}
                <div
                  style={{
                    height: 180,
                    background: "var(--bg)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                  }}
                >
                  {moto.image ? (
                    <img
                      src={moto.image}
                      alt={moto.modele}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          "https://via.placeholder.com/300x180/4F6CF7/FFFFFF?text=🏍️";
                      }}
                    />
                  ) : (
                    <Bike size={64} color="var(--text-3)" />
                  )}
                  <div
                    style={{
                      position: "absolute",
                      top: 8,
                      right: 8,
                    }}
                  >
                    <StatusBadge disponible={moto.disponible} stock={moto.stock} />
                  </div>
                  <div
                    style={{
                      position: "absolute",
                      top: 8,
                      left: 8,
                    }}
                  >
                    <CategoryBadge category={moto.categorie} />
                  </div>
                </div>

                {/* Infos */}
                <div style={{ padding: "16px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                    <div>
                      <h3 style={{ fontSize: 15, fontWeight: 700, color: "var(--text-1)", margin: 0 }}>
                        {moto.modele}
                      </h3>
                      <p style={{ fontSize: 12, color: "var(--text-3)", margin: "2px 0 0" }}>
                        {moto.marque}
                      </p>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontWeight: 700, color: "var(--brand)" }}>
                        {formatPrice(moto.prix)}
                      </div>
                      {moto.prixLeasingJour && (
                        <div style={{ fontSize: 10, color: "var(--text-3)" }}>
                          {formatPrice(moto.prixLeasingJour)}/jour
                        </div>
                      )}
                    </div>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      gap: 12,
                      paddingTop: 12,
                      borderTop: "1px solid var(--border)",
                      fontSize: 12,
                      color: "var(--text-2)",
                    }}
                  >
                    <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                      <Gauge size={14} />
                      {moto.cylindree || "N/A"} cc
                    </span>
                    <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                      <Tag size={14} />
                      {moto.couleur}
                    </span>
                    <span style={{ display: "flex", alignItems: "center", gap: 4, marginLeft: "auto" }}>
                      <Package size={14} />
                      {moto.stock}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* ─── Pagination (grille) ─── */}
      {viewMode === 'grid' && totalItems > 0 && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 12,
            padding: "12px 16px",
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: 12,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 13, color: "var(--text-2)" }}>
            <span>
              {startIndex + 1} - {endIndex} sur {totalItems}
            </span>
            <select
              value={itemsPerPage}
              onChange={handleItemsPerPageChange}
              style={{
                padding: "4px 8px",
                borderRadius: 6,
                border: "1px solid var(--border)",
                background: "var(--surface)",
                color: "var(--text-1)",
                fontSize: 12,
                outline: "none",
              }}
            >
              {[10, 20, 30, 50].map((n) => (
                <option key={n} value={n}>
                  {n} par page
                </option>
              ))}
            </select>
          </div>

          <div style={{ display: "flex", gap: 4 }}>
            <button
              onClick={() => handlePageChange(1)}
              disabled={currentPage === 1}
              style={{
                padding: "6px 10px",
                borderRadius: 6,
                border: "1px solid var(--border)",
                background: "var(--surface)",
                color: currentPage === 1 ? "var(--text-3)" : "var(--text-1)",
                cursor: currentPage === 1 ? "not-allowed" : "pointer",
                transition: "all 0.2s",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ChevronsLeft size={16} />
            </button>
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              style={{
                padding: "6px 10px",
                borderRadius: 6,
                border: "1px solid var(--border)",
                background: "var(--surface)",
                color: currentPage === 1 ? "var(--text-3)" : "var(--text-1)",
                cursor: currentPage === 1 ? "not-allowed" : "pointer",
                transition: "all 0.2s",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ChevronLeft size={16} />
            </button>

            <div style={{ display: "flex", gap: 4 }}>
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }
                return (
                  <button
                    key={pageNum}
                    onClick={() => handlePageChange(pageNum)}
                    style={{
                      padding: "6px 12px",
                      borderRadius: 6,
                      border: currentPage === pageNum ? "2px solid var(--brand)" : "1px solid var(--border)",
                      background: currentPage === pageNum ? "var(--brand-light)" : "var(--surface)",
                      color: currentPage === pageNum ? "var(--brand)" : "var(--text-1)",
                      fontWeight: currentPage === pageNum ? 700 : 500,
                      cursor: "pointer",
                      transition: "all 0.2s",
                      minWidth: 36,
                    }}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              style={{
                padding: "6px 10px",
                borderRadius: 6,
                border: "1px solid var(--border)",
                background: "var(--surface)",
                color: currentPage === totalPages ? "var(--text-3)" : "var(--text-1)",
                cursor: currentPage === totalPages ? "not-allowed" : "pointer",
                transition: "all 0.2s",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ChevronRight size={16} />
            </button>
            <button
              onClick={() => handlePageChange(totalPages)}
              disabled={currentPage === totalPages}
              style={{
                padding: "6px 10px",
                borderRadius: 6,
                border: "1px solid var(--border)",
                background: "var(--surface)",
                color: currentPage === totalPages ? "var(--text-3)" : "var(--text-1)",
                cursor: currentPage === totalPages ? "not-allowed" : "pointer",
                transition: "all 0.2s",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ChevronsRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* ─── Modal détails moto ─── */}
      {selectedMoto && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            backdropFilter: "blur(4px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
            padding: 20,
          }}
          onClick={() => setSelectedMoto(null)}
        >
          <div
            style={{
              background: "var(--surface)",
              borderRadius: 16,
              padding: 32,
              maxWidth: 500,
              width: "100%",
              maxHeight: "80vh",
              overflow: "auto",
              position: "relative",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedMoto(null)}
              style={{
                position: "absolute",
                top: 16,
                right: 16,
                background: "none",
                border: "none",
                fontSize: 20,
                color: "var(--text-3)",
                cursor: "pointer",
              }}
            >
              ✕
            </button>

            {/* Image */}
            <div
              style={{
                width: "100%",
                height: 200,
                borderRadius: 12,
                overflow: "hidden",
                background: "var(--bg)",
                marginBottom: 20,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {selectedMoto.image ? (
                <img
                  src={selectedMoto.image}
                  alt={selectedMoto.modele}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "https://via.placeholder.com/500x200/4F6CF7/FFFFFF?text=🏍️";
                  }}
                />
              ) : (
                <Bike size={80} color="var(--text-3)" />
              )}
            </div>

            <div style={{ marginBottom: 24 }}>
              <h2 style={{ fontSize: 20, fontWeight: 700, color: "var(--text-1)", margin: 0 }}>
                {selectedMoto.modele}
              </h2>
              <p style={{ fontSize: 14, color: "var(--text-3)", margin: "4px 0 0" }}>
                {selectedMoto.marque}
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div>
                  <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Prix</p>
                  <p style={{ fontSize: 16, fontWeight: 700, color: "var(--brand)", margin: "2px 0 0" }}>
                    {formatPrice(selectedMoto.prix)}
                  </p>
                </div>
                <div>
                  <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Prix Leasing / Jour</p>
                  <p style={{ fontSize: 14, color: "var(--text-1)", margin: "2px 0 0" }}>
                    {selectedMoto.prixLeasingJour ? formatPrice(selectedMoto.prixLeasingJour) : "N/A"}
                  </p>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div>
                  <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Cylindrée</p>
                  <p style={{ fontSize: 14, color: "var(--text-1)", margin: "2px 0 0" }}>
                    {selectedMoto.cylindree || "N/A"} cc
                  </p>
                </div>
                <div>
                  <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Année</p>
                  <p style={{ fontSize: 14, color: "var(--text-1)", margin: "2px 0 0" }}>
                    {selectedMoto.annee || "N/A"}
                  </p>
                </div>
              </div>

              <div>
                <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Couleur</p>
                <p style={{ fontSize: 14, color: "var(--text-1)", margin: "2px 0 0" }}>
                  {selectedMoto.couleur}
                </p>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div>
                  <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Stock</p>
                  <p style={{ fontSize: 14, color: "var(--text-1)", margin: "2px 0 0" }}>
                    {selectedMoto.stock} unités
                  </p>
                </div>
                <div>
                  <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Catégorie</p>
                  <CategoryBadge category={selectedMoto.categorie} />
                </div>
              </div>

              <div>
                <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Statut</p>
                <StatusBadge disponible={selectedMoto.disponible} stock={selectedMoto.stock} />
              </div>

              {selectedMoto.dateAjout && (
                <div>
                  <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Date d'ajout</p>
                  <p style={{ fontSize: 14, color: "var(--text-1)", margin: "2px 0 0" }}>
                    {new Date(selectedMoto.dateAjout).toLocaleDateString('fr-FR', {
                      day: '2-digit',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin {
          animation: spin 1s linear infinite;
        }
      `}</style>
    </div>
  );
}

// src/presentation/pages/motos/MotoDetailPage.tsx
export const MotoDetailPage = () => {
  return (
    <div>
      <h1>Détail de la moto</h1>
      {/* Détails de la moto */}
    </div>
  );
};

// src/presentation/pages/motos/MotoCreatePage.tsx
export const MotoCreatePage = () => {
  return (
    <div>
      <h1>Nouvelle moto</h1>
      {/* Formulaire de création */}
    </div>
  );
};