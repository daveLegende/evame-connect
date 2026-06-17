// src/presentation/pages/leasing/LeasingPage.tsx
import { useEffect, useState, useMemo } from "react";
import {
  Search,
  Plus,
  Filter,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  FileSignature,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Eye,
  Edit,
  Trash2,
  Download,
  RefreshCw,
  TrendingUp,
  TrendingDown,
  Users,
  Building2,
  DollarSign,
  Percent,
  AlertCircle,
  CreditCard,
  ArrowUpRight,
  ArrowDownRight,
  Receipt,
  User,
  Bike,
  Phone,
  CalendarDays,
  Hourglass,
} from "lucide-react";
import { useLeasingStore } from "@/presentation/stores/leasingStore";
import { LeasingContrat, StatutLeasing, FrequencePaiement } from "@/domain/models/LeasingContrat";
import { ModePaiement } from "@/domain/models/Vente";

// ─── Composants ──────────────────────────────────────────────────────────────

const StatusBadge = ({ status }: { status: StatutLeasing }) => {
  const config: Record<StatutLeasing, { bg: string; color: string; label: string; icon: React.ReactNode }> = {
    actif: {
      bg: "var(--success-light)",
      color: "var(--success)",
      label: "Actif",
      icon: <CheckCircle size={12} />,
    },
    termine: {
      bg: "var(--bg)",
      color: "var(--text-3)",
      label: "Terminé",
      icon: <CheckCircle size={12} />,
    },
    en_retard: {
      bg: "var(--danger-light)",
      color: "var(--danger)",
      label: "En retard",
      icon: <AlertCircle size={12} />,
    },
    resilie: {
      bg: "var(--warning-light)",
      color: "var(--warning)",
      label: "Résilié",
      icon: <XCircle size={12} />,
    },
  };

  const style = config[status] || config.actif;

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

const FrequencyBadge = ({ frequency }: { frequency: FrequencePaiement }) => {
  const config: Record<FrequencePaiement, { label: string; icon: React.ReactNode }> = {
    journalier: { label: "Journalier", icon: <Clock size={12} /> },
    hebdomadaire: { label: "Hebdomadaire", icon: <CalendarDays size={12} /> },
    mensuel: { label: "Mensuel", icon: <Calendar size={12} /> },
  };

  const style = config[frequency] || config.mensuel;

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
        background: "var(--brand-light)",
        color: "var(--brand)",
      }}
    >
      {style.icon}
      {style.label}
    </span>
  );
};

const ProgressBar = ({ value, max }: { value: number; max: number }) => {
  const percentage = Math.min((value / max) * 100, 100);
  const color = percentage >= 80 ? "var(--success)" : percentage >= 50 ? "var(--warning)" : "var(--brand)";

  return (
    <div
      style={{
        width: 120,
        height: 6,
        borderRadius: 3,
        background: "var(--bg)",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <div
        style={{
          width: `${percentage}%`,
          height: "100%",
          background: color,
          borderRadius: 3,
          transition: "width 0.3s ease",
        }}
      />
      <span
        style={{
          position: "absolute",
          right: 0,
          top: -14,
          fontSize: 9,
          color: "var(--text-3)",
          fontWeight: 500,
        }}
      >
        {Math.round(percentage)}%
      </span>
    </div>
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

// ─── Page principale ──────────────────────────────────────────────────────────

export function LeasingListPage() {
  const { contrats, isLoading, error, fetchContrats, getStats } = useLeasingStore();

  // État local
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [selectedContrat, setSelectedContrat] = useState<LeasingContrat | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    statut: '' as StatutLeasing | '',
    frequence: '' as FrequencePaiement | '',
    client: '',
    moto: '',
    montantMin: '',
    montantMax: '',
  });

  // Chargement initial
  useEffect(() => {
    fetchContrats();
  }, []);

  // Statistiques
  const stats = useMemo(() => {
    const total = contrats.length;
    const actifs = contrats.filter((c) => c.statut === 'actif').length;
    const enRetard = contrats.filter((c) => c.statut === 'en_retard').length;
    const termines = contrats.filter((c) => c.statut === 'termine').length;
    const resilies = contrats.filter((c) => c.statut === 'resilie').length;
    const totalEncaisse = contrats.reduce((sum, c) => sum + c.montantPaye, 0);
    const totalRestant = contrats.reduce((sum, c) => sum + c.resteAPayer, 0);
    const tauxRecouvrement = totalEncaisse + totalRestant > 0
      ? (totalEncaisse / (totalEncaisse + totalRestant)) * 100
      : 0;

    return {
      total,
      actifs,
      enRetard,
      termines,
      resilies,
      totalEncaisse,
      totalRestant,
      tauxRecouvrement,
      progressionMoyenne: contrats.length > 0
        ? contrats.reduce((sum, c) => sum + c.progression, 0) / contrats.length
        : 0,
    };
  }, [contrats]);

  // Filtrage et recherche
  const filteredContrats = useMemo(() => {
    let result = contrats;

    // Recherche
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (c) =>
          c.clientNom.toLowerCase().includes(q) ||
          c.motoModele.toLowerCase().includes(q) ||
          c.clientTel.includes(q)
      );
    }

    // Filtres
    if (filters.statut) {
      result = result.filter((c) => c.statut === filters.statut);
    }
    if (filters.frequence) {
      result = result.filter((c) => c.frequence === filters.frequence);
    }
    if (filters.client) {
      result = result.filter((c) =>
        c.clientNom.toLowerCase().includes(filters.client.toLowerCase())
      );
    }
    if (filters.moto) {
      result = result.filter((c) =>
        c.motoModele.toLowerCase().includes(filters.moto.toLowerCase())
      );
    }
    if (filters.montantMin) {
      result = result.filter((c) => c.montantTotal >= Number(filters.montantMin));
    }
    if (filters.montantMax) {
      result = result.filter((c) => c.montantTotal <= Number(filters.montantMax));
    }

    // Tri par date de début (plus récent d'abord)
    return result.sort((a, b) =>
      new Date(b.dateDebut).getTime() - new Date(a.dateDebut).getTime()
    );
  }, [contrats, searchQuery, filters]);

  // Pagination
  const totalItems = filteredContrats.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const currentItems = filteredContrats.slice(startIndex, endIndex);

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
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setFilters({ statut: '', frequence: '', client: '', moto: '', montantMin: '', montantMax: '' });
    setShowFilters(false);
  };

  const getDaysRemaining = (contrat: LeasingContrat) => {
    const start = new Date(contrat.dateDebut);
    const end = new Date(start);
    end.setDate(end.getDate() + contrat.dureeJours);
    const now = new Date();
    const diff = Math.ceil((end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    return diff;
  };

  // ─── Rendu ──────────────────────────────────────────────────────────────────

  if (isLoading && contrats.length === 0) {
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
        <p style={{ color: "var(--text-2)" }}>Chargement des contrats leasing...</p>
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
        <div style={{ fontSize: 48, marginBottom: 8 }}>📄</div>
        <h2 style={{ color: "var(--text-1)" }}>Erreur de chargement</h2>
        <p style={{ color: "var(--text-2)", maxWidth: 400 }}>{error}</p>
        <button
          onClick={fetchContrats}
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
            Contrats Leasing
          </h1>
          <p style={{ fontSize: 13, color: "var(--text-3)", margin: "4px 0 0" }}>
            Gérez vos contrats de leasing moto
          </p>
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button
            onClick={() => fetchContrats()}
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
            Nouveau contrat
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
          { label: "Total contrats", value: stats.total, icon: <FileSignature size={18} />, color: "var(--brand)" },
          { label: "Actifs", value: stats.actifs, icon: <CheckCircle size={18} />, color: "var(--success)" },
          { label: "En retard", value: stats.enRetard, icon: <AlertCircle size={18} />, color: "var(--danger)" },
          { label: "Taux recouvrement", value: `${Math.round(stats.tauxRecouvrement)}%`, icon: <Percent size={18} />, color: "var(--warning)" },
          { label: "Total encaissé", value: formatPrice(stats.totalEncaisse), icon: <CreditCard size={18} />, color: "var(--purple)" },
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
              placeholder="Rechercher client, moto ou téléphone..."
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
                onClick={() => setSearchQuery("")}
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
              <option value="actif">Actif</option>
              <option value="en_retard">En retard</option>
              <option value="termine">Terminé</option>
              <option value="resilie">Résilié</option>
            </select>

            <select
              value={filters.frequence}
              onChange={(e) => setFilters({ ...filters, frequence: e.target.value as any })}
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
              placeholder="Modèle moto..."
              value={filters.moto}
              onChange={(e) => setFilters({ ...filters, moto: e.target.value })}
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

            {(filters.statut || filters.frequence || filters.client || filters.moto || filters.montantMin || filters.montantMax) && (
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
                  Période
                </th>
                <th style={{ padding: "12px 16px", textAlign: "right", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  Montant
                </th>
                <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  Progression
                </th>
                <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  Fréquence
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
                    <div style={{ fontSize: 40, marginBottom: 8 }}>📄</div>
                    <p style={{ fontSize: 14, margin: 0 }}>Aucun contrat leasing trouvé</p>
                    <p style={{ fontSize: 12, margin: "4px 0 0" }}>
                      {searchQuery || filters.statut || filters.frequence
                        ? "Essayez de modifier vos filtres"
                        : "Commencez par créer un nouveau contrat"}
                    </p>
                  </td>
                </tr>
              ) : (
                currentItems.map((contrat, index) => {
                  const daysRemaining = getDaysRemaining(contrat);
                  const isNearEnd = daysRemaining <= 7 && daysRemaining > 0;
                  const isOverdue = daysRemaining < 0;

                  return (
                    <tr
                      key={contrat.id}
                      style={{
                        borderBottom:
                          index < currentItems.length - 1 ? "1px solid var(--border)" : "none",
                        transition: "background 0.15s",
                        background: isOverdue ? "var(--danger-light)" : isNearEnd ? "var(--warning-light)" : "transparent",
                      }}
                      onMouseEnter={(e) => {
                        if (!isOverdue && !isNearEnd) {
                          e.currentTarget.style.background = "var(--bg)";
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!isOverdue && !isNearEnd) {
                          e.currentTarget.style.background = "transparent";
                        }
                      }}
                    >
                      {/* Client / Moto */}
                      <td style={{ padding: "12px 16px" }}>
                        <div>
                          <div style={{ fontWeight: 600, color: "var(--text-1)", display: "flex", alignItems: "center", gap: 6 }}>
                            <User size={14} color="var(--text-3)" />
                            {contrat.clientNom}
                          </div>
                          <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 2, display: "flex", alignItems: "center", gap: 6 }}>
                            <Bike size={12} color="var(--text-3)" />
                            {contrat.motoModele}
                          </div>
                          <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 1, display: "flex", alignItems: "center", gap: 6 }}>
                            <Phone size={11} color="var(--text-3)" />
                            {contrat.clientTel}
                          </div>
                        </div>
                      </td>

                      {/* Période */}
                      <td style={{ padding: "12px 16px" }}>
                        <div style={{ fontSize: 12, color: "var(--text-1)" }}>
                          <div>Début: {formatDate(contrat.dateDebut)}</div>
                          <div style={{ fontSize: 11, color: "var(--text-3)" }}>
                            {contrat.dureeJours} jours
                            {contrat.dateFinPrevue && (
                              <span> · Fin: {formatDate(contrat.dateFinPrevue)}</span>
                            )}
                          </div>
                          {contrat.statut === 'actif' && (
                            <div
                              style={{
                                fontSize: 10,
                                fontWeight: 600,
                                color: isOverdue ? "var(--danger)" : isNearEnd ? "var(--warning)" : "var(--success)",
                                marginTop: 2,
                              }}
                            >
                              {isOverdue
                                ? `⚠️ ${Math.abs(daysRemaining)} jours de dépassement`
                                : isNearEnd
                                ? `⏳ ${daysRemaining} jours restants`
                                : `✅ ${daysRemaining} jours restants`}
                            </div>
                          )}
                        </div>
                      </td>

                      {/* Montant */}
                      <td style={{ padding: "12px 16px", textAlign: "right" }}>
                        <div>
                          <div style={{ fontWeight: 700, color: "var(--text-1)" }}>
                            {formatPrice(contrat.montantTotal)}
                          </div>
                          <div style={{ fontSize: 11, color: "var(--text-3)" }}>
                            Payé: {formatPrice(contrat.montantPaye)}
                          </div>
                          <div style={{ fontSize: 11, color: "var(--danger)", fontWeight: 500 }}>
                            Reste: {formatPrice(contrat.resteAPayer)}
                          </div>
                        </div>
                      </td>

                      {/* Progression */}
                      <td style={{ padding: "12px 16px" }}>
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                          <ProgressBar value={contrat.montantPaye} max={contrat.montantTotal} />
                        </div>
                      </td>

                      {/* Fréquence */}
                      <td style={{ padding: "12px 16px", textAlign: "center" }}>
                        <FrequencyBadge frequency={contrat.frequence} />
                      </td>

                      {/* Statut */}
                      <td style={{ padding: "12px 16px", textAlign: "center" }}>
                        <StatusBadge status={contrat.statut} />
                      </td>

                      {/* Actions */}
                      <td style={{ padding: "12px 16px", textAlign: "center" }}>
                        <div style={{ display: "flex", gap: 4, justifyContent: "center" }}>
                          <button
                            onClick={() => setSelectedContrat(contrat)}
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
                              color: "var(--text-3)",
                              cursor: "pointer",
                              transition: "all 0.2s",
                            }}
                            title="Historique paiements"
                          >
                            <Receipt size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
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

      {/* ─── Modal détails contrat ─── */}
      {selectedContrat && (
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
          onClick={() => setSelectedContrat(null)}
        >
          <div
            style={{
              background: "var(--surface)",
              borderRadius: 16,
              padding: 32,
              maxWidth: 600,
              width: "100%",
              maxHeight: "80vh",
              overflow: "auto",
              position: "relative",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedContrat(null)}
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
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <h2 style={{ fontSize: 20, fontWeight: 700, color: "var(--text-1)", margin: 0 }}>
                  Contrat Leasing
                </h2>
                <StatusBadge status={selectedContrat.statut} />
              </div>
              <p style={{ fontSize: 13, color: "var(--text-3)", margin: "4px 0 0" }}>
                ID: {selectedContrat.id} · {formatDate(selectedContrat.dateDebut)}
              </p>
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
                      {selectedContrat.clientNom}
                    </p>
                    <p style={{ fontSize: 12, color: "var(--text-3)", margin: 0 }}>
                      <Phone size={12} style={{ marginRight: 4 }} />
                      {selectedContrat.clientTel}
                    </p>
                  </div>
                  <div style={{ fontSize: 12, color: "var(--text-3)" }}>
                    ID: {selectedContrat.clientId}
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
                      {selectedContrat.motoModele}
                    </p>
                    <p style={{ fontSize: 12, color: "var(--text-3)", margin: 0 }}>
                      {selectedContrat.motoId}
                    </p>
                  </div>
                  <FrequencyBadge frequency={selectedContrat.frequence} />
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
                    {formatPrice(selectedContrat.montantTotal)}
                  </p>
                </div>
                <div style={{ textAlign: "center", padding: "8px", background: "var(--bg)", borderRadius: 8 }}>
                  <p style={{ fontSize: 10, color: "var(--text-3)", margin: 0 }}>Payé</p>
                  <p style={{ fontSize: 16, fontWeight: 700, color: "var(--success)", margin: 0 }}>
                    {formatPrice(selectedContrat.montantPaye)}
                  </p>
                </div>
                <div style={{ textAlign: "center", padding: "8px", background: "var(--bg)", borderRadius: 8 }}>
                  <p style={{ fontSize: 10, color: "var(--text-3)", margin: 0 }}>Reste</p>
                  <p style={{ fontSize: 16, fontWeight: 700, color: "var(--danger)", margin: 0 }}>
                    {formatPrice(selectedContrat.resteAPayer)}
                  </p>
                </div>
              </div>

              {/* Progression */}
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--text-2)", marginBottom: 4 }}>
                  <span>Progression</span>
                  <span>{Math.round(selectedContrat.progression)}%</span>
                </div>
                <ProgressBar value={selectedContrat.montantPaye} max={selectedContrat.montantTotal} />
              </div>

              {/* Détails */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                <div>
                  <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Début</p>
                  <p style={{ fontSize: 13, color: "var(--text-1)", margin: 0 }}>{formatDate(selectedContrat.dateDebut)}</p>
                </div>
                <div>
                  <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Durée</p>
                  <p style={{ fontSize: 13, color: "var(--text-1)", margin: 0 }}>{selectedContrat.dureeJours} jours</p>
                </div>
                <div>
                  <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Montant journalier</p>
                  <p style={{ fontSize: 13, color: "var(--text-1)", margin: 0 }}>{formatPrice(selectedContrat.montantJournalier)}</p>
                </div>
                <div>
                  <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Dernier paiement</p>
                  <p style={{ fontSize: 13, color: "var(--text-1)", margin: 0 }}>
                    {selectedContrat.dernierPaiement ? formatDate(selectedContrat.dernierPaiement) : "Aucun"}
                  </p>
                </div>
              </div>

              {selectedContrat.observations && (
                <div>
                  <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Observations</p>
                  <p style={{ fontSize: 13, color: "var(--text-1)", margin: "4px 0 0", background: "var(--bg)", padding: 8, borderRadius: 6 }}>
                    {selectedContrat.observations}
                  </p>
                </div>
              )}

              {/* Historique paiements */}
              {selectedContrat.historiquePaiements && selectedContrat.historiquePaiements.length > 0 && (
                <div>
                  <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                    Historique des paiements
                  </p>
                  <div style={{ maxHeight: 120, overflow: "auto", marginTop: 8 }}>
                    {selectedContrat.historiquePaiements.map((paiement) => (
                      <div
                        key={paiement.id}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          padding: "6px 8px",
                          borderBottom: "1px solid var(--border)",
                          fontSize: 12,
                        }}
                      >
                        <span style={{ color: "var(--text-2)" }}>{formatDate(paiement.date)}</span>
                        <span style={{ fontWeight: 600, color: "var(--text-1)" }}>
                          {formatPrice(paiement.montant)}
                        </span>
                        <span style={{ fontSize: 11, color: "var(--text-3)" }}>
                          {paiement.modePaiement}
                        </span>
                      </div>
                    ))}
                  </div>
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

// src/presentation/pages/leasing/LeasingDetailPage.tsx
export const LeasingDetailPage = () => {
  return (
    <div>
      <h1>Détail du contrat leasing</h1>
      {/* Détails du contrat */}
    </div>
  );
};

// src/presentation/pages/leasing/LeasingCreatePage.tsx
export const LeasingCreatePage = () => {
  return (
    <div>
      <h1>Nouveau contrat leasing</h1>
      {/* Formulaire de création */}
    </div>
  );
};