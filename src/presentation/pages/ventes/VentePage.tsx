// src/presentation/pages/ventes/VentesPage.tsx
import { useEffect, useState, useMemo } from "react";
import {
  Search,
  Plus,
  Filter,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  ShoppingCart,
  CreditCard,
  CheckCircle,
  XCircle,
  AlertCircle,
  Eye,
  Edit,
  Trash2,
  Download,
  RefreshCw,
  User,
  Bike,
  Phone,
  Calendar,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Percent,
  Clock,
  Wallet,
  Building2,
  Users,
  Receipt,
  ArrowUpRight,
  ArrowDownRight,
  FileSignature,
  Smartphone,
  Banknote,
  Zap,
} from "lucide-react";
import { useVenteStore } from "@/presentation/stores/venteStore";
import { Vente, ModeAchat, ModePaiement, StatutVente } from "@/domain/models/Vente";

// ─── Composants ──────────────────────────────────────────────────────────────

const StatusBadge = ({ status }: { status: StatutVente }) => {
  const config: Record<StatutVente, { bg: string; color: string; label: string; icon: React.ReactNode }> = {
    en_attente: {
      bg: "var(--warning-light)",
      color: "var(--warning)",
      label: "En attente",
      icon: <Clock size={12} />,
    },
    payee: {
      bg: "var(--success-light)",
      color: "var(--success)",
      label: "Payée",
      icon: <CheckCircle size={12} />,
    },
    annulee: {
      bg: "var(--danger-light)",
      color: "var(--danger)",
      label: "Annulée",
      icon: <XCircle size={12} />,
    },
    en_leasing: {
      bg: "var(--brand-light)",
      color: "var(--brand)",
      label: "En leasing",
      icon: <FileSignature size={12} />,
    },
  };

  const style = config[status] || config.en_attente;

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
        background: style.bg,
        color: style.color,
      }}
    >
      {style.icon}
      {style.label}
    </span>
  );
};

const ModeAchatBadge = ({ mode }: { mode: ModeAchat }) => {
  const config: Record<ModeAchat, { bg: string; color: string; label: string; icon: React.ReactNode }> = {
    comptant: {
      bg: "var(--success-light)",
      color: "var(--success)",
      label: "Comptant",
      icon: <Banknote size={12} />,
    },
    leasing: {
      bg: "var(--brand-light)",
      color: "var(--brand)",
      label: "Leasing",
      icon: <FileSignature size={12} />,
    },
  };

  const style = config[mode] || config.comptant;

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        padding: "2px 10px",
        borderRadius: 12,
        fontSize: 10,
        fontWeight: 600,
        background: style.bg,
        color: style.color,
      }}
    >
      {style.icon}
      {style.label}
    </span>
  );
};

const ModePaiementBadge = ({ mode }: { mode: ModePaiement }) => {
  const config: Record<ModePaiement, { bg: string; color: string; label: string; icon: React.ReactNode }> = {
    especes: {
      bg: "var(--bg)",
      color: "var(--text-2)",
      label: "Espèces",
      icon: <Banknote size={12} />,
    },
    virement: {
      bg: "#D1FAE5",
      color: "#059669",
      label: "Virement",
      icon: <Building2 size={12} />,
    },
    mobile_money: {
      bg: "#EDE9FE",
      color: "#7C3AED",
      label: "Mobile Money",
      icon: <Smartphone size={12} />,
    },
    cheque: {
      bg: "#FEF3C7",
      color: "#D97706",
      label: "Chèque",
      icon: <Receipt size={12} />,
    },
  };

  const style = config[mode] || config.especes;

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        padding: "2px 10px",
        borderRadius: 12,
        fontSize: 10,
        fontWeight: 600,
        background: style.bg,
        color: style.color,
      }}
    >
      {style.icon}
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

const formatDate = (date: string | null) => {
  if (!date) return "N/A";
  return new Date(date).toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

const formatDateTime = (date: string | null) => {
  if (!date) return "N/A";
  return new Date(date).toLocaleString('fr-FR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

// ─── Page principale ──────────────────────────────────────────────────────────

export function VentesPage() {
  const { filtered, isLoading, error, searchQuery, fetchVentes, search } =
    useVenteStore();

  // État local
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [selectedVente, setSelectedVente] = useState<Vente | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    statut: '' as StatutVente | '',
    modeAchat: '' as ModeAchat | '',
    modePaiement: '' as ModePaiement | '',
    commercial: '',
    client: '',
    dateDebut: '',
    dateFin: '',
    montantMin: '',
    montantMax: '',
  });

  // Chargement initial
  useEffect(() => {
    fetchVentes();
  }, []);

  // Réinitialiser la page quand les filtres changent
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, filters]);

  // Filtrage avancé
  const filteredVentes = useMemo(() => {
    let result = filtered;

    if (filters.statut) {
      result = result.filter((v) => v.statut === filters.statut);
    }
    if (filters.modeAchat) {
      result = result.filter((v) => v.modeAchat === filters.modeAchat);
    }
    if (filters.modePaiement) {
      result = result.filter((v) => v.modePaiement === filters.modePaiement);
    }
    if (filters.commercial) {
      result = result.filter((v) =>
        v.commercialNom.toLowerCase().includes(filters.commercial.toLowerCase())
      );
    }
    if (filters.client) {
      result = result.filter((v) =>
        v.clientNom.toLowerCase().includes(filters.client.toLowerCase())
      );
    }
    if (filters.dateDebut) {
      result = result.filter((v) => v.date >= filters.dateDebut);
    }
    if (filters.dateFin) {
      result = result.filter((v) => v.date <= filters.dateFin);
    }
    if (filters.montantMin) {
      result = result.filter((v) => v.montant >= Number(filters.montantMin));
    }
    if (filters.montantMax) {
      result = result.filter((v) => v.montant <= Number(filters.montantMax));
    }

    // Tri par date (plus récent d'abord)
    return result.sort((a, b) =>
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }, [filtered, filters]);

  // Pagination
  const totalItems = filteredVentes.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const currentItems = filteredVentes.slice(startIndex, endIndex);

  // Statistiques
  const stats = useMemo(() => {
    const total = filteredVentes.length;
    const payees = filteredVentes.filter((v) => v.statut === 'payee').length;
    const enAttente = filteredVentes.filter((v) => v.statut === 'en_attente').length;
    const enLeasing = filteredVentes.filter((v) => v.statut === 'en_leasing').length;
    const annulees = filteredVentes.filter((v) => v.statut === 'annulee').length;
    
    const montantTotal = filteredVentes.reduce((sum, v) => sum + v.montant, 0);
    const montantPaye = filteredVentes
      .filter((v) => v.statut === 'payee')
      .reduce((sum, v) => sum + v.montant, 0);
    const montantLeasing = filteredVentes
      .filter((v) => v.statut === 'en_leasing')
      .reduce((sum, v) => sum + v.montant, 0);
    
    const comptant = filteredVentes.filter((v) => v.modeAchat === 'comptant').length;
    const leasing = filteredVentes.filter((v) => v.modeAchat === 'leasing').length;

    const paiements: Record<ModePaiement, number> = {
      especes: 0,
      virement: 0,
      mobile_money: 0,
      cheque: 0,
    };
    filteredVentes.forEach((v) => {
      if (v.statut === 'payee' || v.statut === 'en_leasing') {
        paiements[v.modePaiement] = (paiements[v.modePaiement] || 0) + v.montant;
      }
    });

    const panierMoyen = total > 0 ? Math.round(montantTotal / total) : 0;

    return {
      total,
      payees,
      enAttente,
      enLeasing,
      annulees,
      montantTotal,
      montantPaye,
      montantLeasing,
      comptant,
      leasing,
      paiements,
      panierMoyen,
      tauxConversion: total > 0 ? Math.round((payees / total) * 100) : 0,
    };
  }, [filteredVentes]);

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
    setFilters({
      statut: '',
      modeAchat: '',
      modePaiement: '',
      commercial: '',
      client: '',
      dateDebut: '',
      dateFin: '',
      montantMin: '',
      montantMax: '',
    });
    setShowFilters(false);
  };

  // ─── Rendu ──────────────────────────────────────────────────────────────────

  if (isLoading && filteredVentes.length === 0) {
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
        <p style={{ color: "var(--text-2)" }}>Chargement des ventes...</p>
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
        <div style={{ fontSize: 48, marginBottom: 8 }}>🛒</div>
        <h2 style={{ color: "var(--text-1)" }}>Erreur de chargement</h2>
        <p style={{ color: "var(--text-2)", maxWidth: 400 }}>{error}</p>
        <button
          onClick={fetchVentes}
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
            Ventes
          </h1>
          <p style={{ fontSize: 13, color: "var(--text-3)", margin: "4px 0 0" }}>
            Gérez l'ensemble de vos ventes
          </p>
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button
            onClick={() => fetchVentes()}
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
            Nouvelle vente
          </button>
        </div>
      </div>

      {/* ─── Statistiques ─── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
          gap: 12,
        }}
      >
        {[
          { label: "Total ventes", value: stats.total, icon: <ShoppingCart size={18} />, color: "var(--brand)" },
          { label: "Payées", value: stats.payees, icon: <CheckCircle size={18} />, color: "var(--success)" },
          { label: "En attente", value: stats.enAttente, icon: <Clock size={18} />, color: "var(--warning)" },
          { label: "En leasing", value: stats.enLeasing, icon: <FileSignature size={18} />, color: "var(--brand)" },
          { label: "CA total", value: formatPrice(stats.montantTotal), icon: <DollarSign size={18} />, color: "var(--purple)" },
          { label: "Panier moyen", value: formatPrice(stats.panierMoyen), icon: <TrendingUp size={18} />, color: "var(--success)" },
          { label: "Comptant", value: stats.comptant, icon: <Banknote size={18} />, color: "var(--success)" },
          { label: "Leasing", value: stats.leasing, icon: <FileSignature size={18} />, color: "var(--brand)" },
        ].map((stat, index) => (
          <div
            key={index}
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: 12,
              padding: "12px 16px",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 8,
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
              <p style={{ fontSize: 16, fontWeight: 700, color: "var(--text-1)", margin: 0 }}>
                {stat.value}
              </p>
              <p style={{ fontSize: 10, color: "var(--text-3)", margin: 0 }}>{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ─── Répartition paiements ─── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          gap: 12,
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: 12,
          padding: "16px 20px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <CreditCard size={18} color="var(--text-3)" />
          <span style={{ fontSize: 13, fontWeight: 600, color: "var(--text-1)" }}>
            Répartition paiements:
          </span>
        </div>
        {Object.entries(stats.paiements).map(([mode, montant]) => (
          <div key={mode} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <ModePaiementBadge mode={mode as ModePaiement} />
            <span style={{ fontSize: 13, fontWeight: 600, color: "var(--text-1)" }}>
              {formatPrice(montant)}
            </span>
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
              placeholder="Rechercher client, commercial ou statut..."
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
              value={filters.statut}
              onChange={(e) => setFilters({ ...filters, statut: e.target.value as any })}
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
              <option value="payee">Payée</option>
              <option value="en_attente">En attente</option>
              <option value="en_leasing">En leasing</option>
              <option value="annulee">Annulée</option>
            </select>

            <select
              value={filters.modeAchat}
              onChange={(e) => setFilters({ ...filters, modeAchat: e.target.value as any })}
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
              <option value="">Tous modes achat</option>
              <option value="comptant">Comptant</option>
              <option value="leasing">Leasing</option>
            </select>

            <select
              value={filters.modePaiement}
              onChange={(e) => setFilters({ ...filters, modePaiement: e.target.value as any })}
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
              <option value="">Tous modes paiement</option>
              <option value="especes">Espèces</option>
              <option value="virement">Virement</option>
              <option value="mobile_money">Mobile Money</option>
              <option value="cheque">Chèque</option>
            </select>

            <input
              type="text"
              placeholder="Commercial..."
              value={filters.commercial}
              onChange={(e) => setFilters({ ...filters, commercial: e.target.value })}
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

            <input
              type="text"
              placeholder="Client..."
              value={filters.client}
              onChange={(e) => setFilters({ ...filters, client: e.target.value })}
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
                type="date"
                value={filters.dateDebut}
                onChange={(e) => setFilters({ ...filters, dateDebut: e.target.value })}
                style={{
                  padding: "6px 12px",
                  borderRadius: 6,
                  border: "1px solid var(--border)",
                  background: "var(--bg)",
                  color: "var(--text-1)",
                  fontSize: 12,
                  outline: "none",
                  minWidth: 130,
                }}
              />
              <span style={{ color: "var(--text-3)" }}>à</span>
              <input
                type="date"
                value={filters.dateFin}
                onChange={(e) => setFilters({ ...filters, dateFin: e.target.value })}
                style={{
                  padding: "6px 12px",
                  borderRadius: 6,
                  border: "1px solid var(--border)",
                  background: "var(--bg)",
                  color: "var(--text-1)",
                  fontSize: 12,
                  outline: "none",
                  minWidth: 130,
                }}
              />
            </div>

            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <input
                type="number"
                placeholder="Montant min"
                value={filters.montantMin}
                onChange={(e) => setFilters({ ...filters, montantMin: e.target.value })}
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
                placeholder="Montant max"
                value={filters.montantMax}
                onChange={(e) => setFilters({ ...filters, montantMax: e.target.value })}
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

            {(filters.statut || filters.modeAchat || filters.modePaiement || filters.commercial || filters.client || filters.dateDebut || filters.dateFin || filters.montantMin || filters.montantMax) && (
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

      {/* ─── Tableau ─── */}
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
                <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em", minWidth: 140 }}>
                  Client / Moto
                </th>
                <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  Vente
                </th>
                <th style={{ padding: "12px 16px", textAlign: "right", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  Montant
                </th>
                <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  Mode achat
                </th>
                <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  Paiement
                </th>
                <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  Commercial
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
                  <td colSpan={8} style={{ padding: "48px 16px", textAlign: "center", color: "var(--text-3)" }}>
                    <div style={{ fontSize: 40, marginBottom: 8 }}>🛒</div>
                    <p style={{ fontSize: 14, margin: 0 }}>Aucune vente trouvée</p>
                    <p style={{ fontSize: 12, margin: "4px 0 0" }}>
                      {searchQuery || filters.statut || filters.modeAchat
                        ? "Essayez de modifier vos filtres"
                        : "Commencez par créer une nouvelle vente"}
                    </p>
                  </td>
                </tr>
              ) : (
                currentItems.map((vente, index) => (
                  <tr
                    key={vente.id}
                    style={{
                      borderBottom:
                        index < currentItems.length - 1 ? "1px solid var(--border)" : "none",
                      transition: "background 0.15s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "var(--bg)")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                  >
                    {/* Client / Moto */}
                    <td style={{ padding: "12px 16px" }}>
                      <div>
                        <div style={{ fontWeight: 600, color: "var(--text-1)", display: "flex", alignItems: "center", gap: 6 }}>
                          <User size={14} color="var(--text-3)" />
                          {vente.clientNom}
                        </div>
                        <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 2, display: "flex", alignItems: "center", gap: 6 }}>
                          <Bike size={12} color="var(--text-3)" />
                          {vente.motoModele}
                          {vente.motoMarque && (
                            <span style={{ color: "var(--text-3)", marginLeft: 4 }}>
                              ({vente.motoMarque})
                            </span>
                          )}
                        </div>
                        <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 1, display: "flex", alignItems: "center", gap: 6 }}>
                          <Phone size={11} color="var(--text-3)" />
                          {vente.clientTel}
                        </div>
                      </div>
                    </td>

                    {/* Vente */}
                    <td style={{ padding: "12px 16px" }}>
                      <div style={{ fontSize: 12, color: "var(--text-1)" }}>
                        <div>ID: {vente.id.slice(0, 8)}</div>
                        <div style={{ fontSize: 11, color: "var(--text-3)" }}>
                          <Calendar size={11} style={{ marginRight: 4 }} />
                          {formatDate(vente.date)}
                        </div>
                        {vente.leasingId && (
                          <div style={{ fontSize: 10, color: "var(--brand)" }}>
                            Leasing: {vente.leasingId.slice(0, 8)}
                          </div>
                        )}
                      </div>
                    </td>

                    {/* Montant */}
                    <td style={{ padding: "12px 16px", textAlign: "right" }}>
                      <div>
                        <div style={{ fontWeight: 700, color: "var(--text-1)" }}>
                          {formatPrice(vente.montant)}
                        </div>
                        {vente.remise && vente.remise > 0 && (
                          <div style={{ fontSize: 11, color: "var(--success)" }}>
                            -{vente.remise}% {vente.montantNet && formatPrice(vente.montantNet)}
                          </div>
                        )}
                      </div>
                    </td>

                    {/* Mode achat */}
                    <td style={{ padding: "12px 16px", textAlign: "center" }}>
                      <ModeAchatBadge mode={vente.modeAchat} />
                    </td>

                    {/* Mode paiement */}
                    <td style={{ padding: "12px 16px", textAlign: "center" }}>
                      <ModePaiementBadge mode={vente.modePaiement} />
                    </td>

                    {/* Commercial */}
                    <td style={{ padding: "12px 16px", textAlign: "center" }}>
                      <div style={{ fontSize: 12, color: "var(--text-1)" }}>
                        {vente.commercialNom}
                      </div>
                    </td>

                    {/* Statut */}
                    <td style={{ padding: "12px 16px", textAlign: "center" }}>
                      <StatusBadge status={vente.statut} />
                    </td>

                    {/* Actions */}
                    <td style={{ padding: "12px 16px", textAlign: "center" }}>
                      <div style={{ display: "flex", gap: 4, justifyContent: "center" }}>
                        <button
                          onClick={() => setSelectedVente(vente)}
                          style={{
                            padding: 6,
                            borderRadius: 6,
                            border: "none",
                            background: "transparent",
                            color: "var(--text-3)",
                            cursor: "pointer",
                            transition: "all 0.2s",
                          }}
                          title="Voir détails"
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

        {/* ─── Pagination ─── */}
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

      {/* ─── Modal détails vente ─── */}
      {selectedVente && (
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
          onClick={() => setSelectedVente(null)}
        >
          <div
            style={{
              background: "var(--surface)",
              borderRadius: 16,
              padding: 32,
              maxWidth: 550,
              width: "100%",
              maxHeight: "80vh",
              overflow: "auto",
              position: "relative",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedVente(null)}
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

            <div style={{ marginBottom: 24 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
                <div>
                  <h2 style={{ fontSize: 20, fontWeight: 700, color: "var(--text-1)", margin: 0 }}>
                    Vente #{selectedVente.id.slice(0, 8)}
                  </h2>
                  <p style={{ fontSize: 13, color: "var(--text-3)", margin: "4px 0 0" }}>
                    {formatDateTime(selectedVente.date)}
                  </p>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <StatusBadge status={selectedVente.statut} />
                </div>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {/* Client */}
              <div
                style={{
                  background: "var(--bg)",
                  borderRadius: 10,
                  padding: "12px 16px",
                }}
              >
                <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  Client
                </p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 4 }}>
                  <div>
                    <p style={{ fontSize: 15, fontWeight: 600, color: "var(--text-1)", margin: 0 }}>
                      {selectedVente.clientNom}
                    </p>
                    <p style={{ fontSize: 12, color: "var(--text-3)", margin: 0 }}>
                      <Phone size={12} style={{ marginRight: 4 }} />
                      {selectedVente.clientTel}
                    </p>
                  </div>
                  <div style={{ fontSize: 12, color: "var(--text-3)" }}>
                    ID: {selectedVente.clientId}
                  </div>
                </div>
              </div>

              {/* Moto */}
              <div
                style={{
                  background: "var(--bg)",
                  borderRadius: 10,
                  padding: "12px 16px",
                }}
              >
                <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  Moto
                </p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 4 }}>
                  <div>
                    <p style={{ fontSize: 15, fontWeight: 600, color: "var(--text-1)", margin: 0 }}>
                      {selectedVente.motoModele}
                    </p>
                    {selectedVente.motoMarque && (
                      <p style={{ fontSize: 12, color: "var(--text-3)", margin: 0 }}>
                        {selectedVente.motoMarque}
                      </p>
                    )}
                  </div>
                  <div style={{ fontSize: 12, color: "var(--text-3)" }}>
                    ID: {selectedVente.motoId}
                  </div>
                </div>
              </div>

              {/* Montants */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr",
                  gap: 12,
                }}
              >
                <div style={{ textAlign: "center", padding: "8px", background: "var(--bg)", borderRadius: 8 }}>
                  <p style={{ fontSize: 10, color: "var(--text-3)", margin: 0 }}>Total</p>
                  <p style={{ fontSize: 16, fontWeight: 700, color: "var(--text-1)", margin: 0 }}>
                    {formatPrice(selectedVente.montant)}
                  </p>
                </div>
                {selectedVente.remise && selectedVente.remise > 0 ? (
                  <>
                    <div style={{ textAlign: "center", padding: "8px", background: "var(--bg)", borderRadius: 8 }}>
                      <p style={{ fontSize: 10, color: "var(--text-3)", margin: 0 }}>Remise</p>
                      <p style={{ fontSize: 16, fontWeight: 700, color: "var(--success)", margin: 0 }}>
                        {selectedVente.remise}%
                      </p>
                    </div>
                    <div style={{ textAlign: "center", padding: "8px", background: "var(--bg)", borderRadius: 8 }}>
                      <p style={{ fontSize: 10, color: "var(--text-3)", margin: 0 }}>Net</p>
                      <p style={{ fontSize: 16, fontWeight: 700, color: "var(--brand)", margin: 0 }}>
                        {formatPrice(selectedVente.montantNet || selectedVente.montant)}
                      </p>
                    </div>
                  </>
                ) : (
                  <div style={{ textAlign: "center", padding: "8px", background: "var(--bg)", borderRadius: 8 }}>
                    <p style={{ fontSize: 10, color: "var(--text-3)", margin: 0 }}>Mode achat</p>
                    <ModeAchatBadge mode={selectedVente.modeAchat} />
                  </div>
                )}
              </div>

              {/* Détails */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                <div>
                  <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Mode achat</p>
                  <ModeAchatBadge mode={selectedVente.modeAchat} />
                </div>
                <div>
                  <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Mode paiement</p>
                  <ModePaiementBadge mode={selectedVente.modePaiement} />
                </div>
                <div>
                  <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Commercial</p>
                  <p style={{ fontSize: 13, color: "var(--text-1)", margin: 0 }}>
                    {selectedVente.commercialNom}
                  </p>
                </div>
                {selectedVente.leasingId && (
                  <div>
                    <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Contrat leasing</p>
                    <p style={{ fontSize: 13, color: "var(--brand)", margin: 0 }}>
                      {selectedVente.leasingId}
                    </p>
                  </div>
                )}
              </div>

              {selectedVente.observations && (
                <div>
                  <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Observations</p>
                  <p style={{ fontSize: 13, color: "var(--text-1)", margin: "4px 0 0", background: "var(--bg)", padding: 8, borderRadius: 6, fontStyle: "italic" }}>
                    "{selectedVente.observations}"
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

// src/presentation/pages/ventes/VenteDetailPage.tsx
export const VenteDetailPage = () => {
  return (
    <div>
      <h1>Détail de la vente</h1>
      {/* Détails de la vente */}
    </div>
  );
};

// src/presentation/pages/ventes/VenteCreatePage.tsx
export const VenteCreatePage = () => {
  return (
    <div>
      <h1>Nouvelle vente</h1>
      {/* Formulaire de création */}
    </div>
  );
};