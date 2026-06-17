// src/presentation/pages/interventions/InterventionsPage.tsx
import { useEffect, useState, useMemo } from "react";
import {
  Search,
  Plus,
  Filter,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Wrench,
  Clock,
  CheckCircle,
  XCircle,
  Eye,
  Edit,
  Trash2,
  Download,
  RefreshCw,
  User,
  Bike,
  Phone,
  Flag,
  Timer,
  CheckSquare,
  Activity,
  Settings,
  Zap,
  ToolCase,
} from "lucide-react";
import { useInterventionStore } from "@/presentation/stores/interventionStore";
import { Intervention, StatutIntervention, TypeIntervention } from "@/domain/models/Intervention";

// ─── Composants ──────────────────────────────────────────────────────────────

const StatusBadge = ({ status }: { status: StatutIntervention }) => {
  const config: Record<StatutIntervention, { bg: string; color: string; label: string; icon: React.ReactNode }> = {
    nouvelle: {
      bg: "var(--brand-light)",
      color: "var(--brand)",
      label: "Nouvelle",
      icon: <Clock size={12} />,
    },
    en_traitement: {
      bg: "var(--warning-light)",
      color: "var(--warning)",
      label: "En traitement",
      icon: <Activity size={12} />,
    },
    terminee: {
      bg: "var(--success-light)",
      color: "var(--success)",
      label: "Terminée",
      icon: <CheckCircle size={12} />,
    },
    annulee: {
      bg: "var(--danger-light)",
      color: "var(--danger)",
      label: "Annulée",
      icon: <XCircle size={12} />,
    },
  };

  const style = config[status] || config.nouvelle;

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

const TypeBadge = ({ type }: { type: TypeIntervention }) => {
  const config: Record<TypeIntervention, { bg: string; color: string; label: string; icon: React.ReactNode }> = {
    maintenance: {
      bg: "var(--brand-light)",
      color: "var(--brand)",
      label: "Maintenance",
      icon: <Settings size={12} />,
    },
    reparation: {
      bg: "#FEF3C7",
      color: "#D97706",
      label: "Réparation",
      icon: <Wrench size={12} />,
    },
    revision: {
      bg: "#D1FAE5",
      color: "#059669",
      label: "Révision",
      icon: <CheckSquare size={12} />,
    },
    urgence: {
      bg: "#FEE2E2",
      color: "#DC2626",
      label: "Urgence",
      icon: <Zap size={12} />,
    },
  };

  const style = config[type] || config.maintenance;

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

const PriorityBadge = ({ priority }: { priority?: 'basse' | 'moyenne' | 'haute' }) => {
  if (!priority) return null;
  
  const config: Record<'basse' | 'moyenne' | 'haute', { bg: string; color: string; label: string }> = {
    basse: { bg: "var(--bg)", color: "var(--text-3)", label: "Basse" },
    moyenne: { bg: "var(--warning-light)", color: "var(--warning)", label: "Moyenne" },
    haute: { bg: "var(--danger-light)", color: "var(--danger)", label: "Haute" },
  };

  const style = config[priority];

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
      <Flag size={12} />
      {style.label}
    </span>
  );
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

export function InterventionsPage() {
  const { filtered, isLoading, error, searchQuery, fetchInterventions, search } =
    useInterventionStore();

  // État local
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [selectedIntervention, setSelectedIntervention] = useState<Intervention | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    statut: '' as StatutIntervention | '',
    type: '' as TypeIntervention | '',
    priorite: '' as 'basse' | 'moyenne' | 'haute' | '',
    technicien: '',
    client: '',
    dateDebut: '',
    dateFin: '',
  });

  // Chargement initial
  useEffect(() => {
    fetchInterventions();
  }, []);

  // Réinitialiser la page quand les filtres changent
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, filters]);

  // Filtrage avancé
  const filteredInterventions = useMemo(() => {
    let result = filtered;

    if (filters.statut) {
      result = result.filter((i) => i.statut === filters.statut);
    }
    if (filters.type) {
      result = result.filter((i) => i.type === filters.type);
    }
    if (filters.priorite) {
      result = result.filter((i) => i.priorite === filters.priorite);
    }
    if (filters.technicien) {
      result = result.filter((i) =>
        i.technicienNom?.toLowerCase().includes(filters.technicien.toLowerCase())
      );
    }
    if (filters.client) {
      result = result.filter((i) =>
        i.clientNom.toLowerCase().includes(filters.client.toLowerCase())
      );
    }
    if (filters.dateDebut) {
      result = result.filter((i) => i.date >= filters.dateDebut);
    }
    if (filters.dateFin) {
      result = result.filter((i) => i.date <= filters.dateFin);
    }

    // Tri par date (plus récent d'abord)
    return result.sort((a, b) =>
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }, [filtered, filters]);

  // Pagination
  const totalItems = filteredInterventions.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const currentItems = filteredInterventions.slice(startIndex, endIndex);

  // Statistiques
  const stats = useMemo(() => {
    const total = filteredInterventions.length;
    const nouvelles = filteredInterventions.filter((i) => i.statut === 'nouvelle').length;
    const enTraitement = filteredInterventions.filter((i) => i.statut === 'en_traitement').length;
    const terminees = filteredInterventions.filter((i) => i.statut === 'terminee').length;
    const annulees = filteredInterventions.filter((i) => i.statut === 'annulee').length;
    const urgentes = filteredInterventions.filter((i) => i.type === 'urgence').length;
    const hautePriorite = filteredInterventions.filter((i) => i.priorite === 'haute').length;

    // Temps moyen de résolution (pour les interventions terminées)
    const termineesList = filteredInterventions.filter(
      (i) => i.statut === 'terminee' && i.dateFinReelle
    );
    const tempsMoyen = termineesList.length > 0
      ? termineesList.reduce((sum, i) => {
          const start = new Date(i.date);
          const end = new Date(i.dateFinReelle!);
          const diff = (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24);
          return sum + diff;
        }, 0) / termineesList.length
      : 0;

    return {
      total,
      nouvelles,
      enTraitement,
      terminees,
      annulees,
      urgentes,
      hautePriorite,
      tempsMoyen,
      tauxResolution: total > 0 ? Math.round((terminees / total) * 100) : 0,
    };
  }, [filteredInterventions]);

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
      type: '',
      priorite: '',
      technicien: '',
      client: '',
      dateDebut: '',
      dateFin: '',
    });
    setShowFilters(false);
  };

  // ─── Rendu ──────────────────────────────────────────────────────────────────

  if (isLoading && filteredInterventions.length === 0) {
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
        <p style={{ color: "var(--text-2)" }}>Chargement des interventions...</p>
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
        <div style={{ fontSize: 48, marginBottom: 8 }}>🔧</div>
        <h2 style={{ color: "var(--text-1)" }}>Erreur de chargement</h2>
        <p style={{ color: "var(--text-2)", maxWidth: 400 }}>{error}</p>
        <button
          onClick={fetchInterventions}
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
            Interventions
          </h1>
          <p style={{ fontSize: 13, color: "var(--text-3)", margin: "4px 0 0" }}>
            Gérez les interventions de maintenance et réparation
          </p>
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button
            onClick={() => fetchInterventions()}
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
            Nouvelle intervention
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
          { label: "Total", value: stats.total, icon: <ToolCase size={18} />, color: "var(--brand)" },
          { label: "Nouvelles", value: stats.nouvelles, icon: <Clock size={18} />, color: "var(--brand)" },
          { label: "En traitement", value: stats.enTraitement, icon: <Activity size={18} />, color: "var(--warning)" },
          { label: "Terminées", value: stats.terminees, icon: <CheckCircle size={18} />, color: "var(--success)" },
          { label: "Urgentes", value: stats.urgentes, icon: <Zap size={18} />, color: "var(--danger)" },
          { label: "Haute priorité", value: stats.hautePriorite, icon: <Flag size={18} />, color: "var(--danger)" },
          { label: "Taux résolution", value: `${stats.tauxResolution}%`, icon: <CheckSquare size={18} />, color: "var(--success)" },
          { label: "Temps moyen", value: `${Math.round(stats.tempsMoyen)}j`, icon: <Timer size={18} />, color: "var(--purple)" },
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
              placeholder="Rechercher par immatriculation, type ou technicien..."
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
              <option value="nouvelle">Nouvelle</option>
              <option value="en_traitement">En traitement</option>
              <option value="terminee">Terminée</option>
              <option value="annulee">Annulée</option>
            </select>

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
                minWidth: 120,
              }}
            >
              <option value="">Tous types</option>
              <option value="maintenance">Maintenance</option>
              <option value="reparation">Réparation</option>
              <option value="revision">Révision</option>
              <option value="urgence">Urgence</option>
            </select>

            <select
              value={filters.priorite}
              onChange={(e) => setFilters({ ...filters, priorite: e.target.value as any })}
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
              <option value="">Toutes priorités</option>
              <option value="basse">Basse</option>
              <option value="moyenne">Moyenne</option>
              <option value="haute">Haute</option>
            </select>

            <input
              type="text"
              placeholder="Technicien..."
              value={filters.technicien}
              onChange={(e) => setFilters({ ...filters, technicien: e.target.value })}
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

            {(filters.statut || filters.type || filters.priorite || filters.technicien || filters.client || filters.dateDebut || filters.dateFin) && (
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
                  Problème
                </th>
                <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  Type
                </th>
                <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  Priorité
                </th>
                <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  Technicien
                </th>
                <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  Date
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
                    <div style={{ fontSize: 40, marginBottom: 8 }}>🔧</div>
                    <p style={{ fontSize: 14, margin: 0 }}>Aucune intervention trouvée</p>
                    <p style={{ fontSize: 12, margin: "4px 0 0" }}>
                      {searchQuery || filters.statut || filters.type
                        ? "Essayez de modifier vos filtres"
                        : "Commencez par créer une nouvelle intervention"}
                    </p>
                  </td>
                </tr>
              ) : (
                currentItems.map((intervention, index) => (
                  <tr
                    key={intervention.id}
                    style={{
                      borderBottom:
                        index < currentItems.length - 1 ? "1px solid var(--border)" : "none",
                      transition: "background 0.15s",
                      background: intervention.priorite === 'haute' ? "var(--danger-light)" : "transparent",
                    }}
                    onMouseEnter={(e) => {
                      if (intervention.priorite !== 'haute') {
                        e.currentTarget.style.background = "var(--bg)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (intervention.priorite !== 'haute') {
                        e.currentTarget.style.background = "transparent";
                      }
                    }}
                  >
                    {/* Client / Moto */}
                    <td style={{ padding: "12px 16px" }}>
                      <div>
                        <div style={{ fontWeight: 600, color: "var(--text-1)", display: "flex", alignItems: "center", gap: 6 }}>
                          <User size={14} color="var(--text-3)" />
                          {intervention.clientNom}
                        </div>
                        <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 2, display: "flex", alignItems: "center", gap: 6 }}>
                          <Bike size={12} color="var(--text-3)" />
                          {intervention.motoModele}
                          {intervention.motoImmatriculation && (
                            <span style={{ color: "var(--text-3)", marginLeft: 4 }}>
                              ({intervention.motoImmatriculation})
                            </span>
                          )}
                        </div>
                        <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 1, display: "flex", alignItems: "center", gap: 6 }}>
                          <Phone size={11} color="var(--text-3)" />
                          {intervention.clientTel}
                        </div>
                      </div>
                    </td>

                    {/* Problème */}
                    <td style={{ padding: "12px 16px" }}>
                      <div style={{ fontSize: 12, color: "var(--text-1)", maxWidth: 180 }}>
                        {intervention.probleme.length > 40
                          ? `${intervention.probleme.substring(0, 40)}...`
                          : intervention.probleme}
                      </div>
                      {intervention.commentaire && (
                        <div style={{ fontSize: 10, color: "var(--text-3)", marginTop: 2 }}>
                          💬 {intervention.commentaire.length > 30
                            ? `${intervention.commentaire.substring(0, 30)}...`
                            : intervention.commentaire}
                        </div>
                      )}
                    </td>

                    {/* Type */}
                    <td style={{ padding: "12px 16px", textAlign: "center" }}>
                      <TypeBadge type={intervention.type} />
                    </td>

                    {/* Priorité */}
                    <td style={{ padding: "12px 16px", textAlign: "center" }}>
                      <PriorityBadge priority={intervention.priorite} />
                    </td>

                    {/* Technicien */}
                    <td style={{ padding: "12px 16px", textAlign: "center" }}>
                      <div style={{ fontSize: 12, color: "var(--text-1)" }}>
                        {intervention.technicienNom || "Non assigné"}
                      </div>
                    </td>

                    {/* Date */}
                    <td style={{ padding: "12px 16px", textAlign: "center" }}>
                      <div style={{ fontSize: 11, color: "var(--text-1)" }}>
                        {formatDate(intervention.date)}
                      </div>
                      {intervention.dateFinPrevue && (
                        <div style={{ fontSize: 10, color: "var(--text-3)" }}>
                          Fin prévue: {formatDate(intervention.dateFinPrevue)}
                        </div>
                      )}
                    </td>

                    {/* Statut */}
                    <td style={{ padding: "12px 16px", textAlign: "center" }}>
                      <StatusBadge status={intervention.statut} />
                    </td>

                    {/* Actions */}
                    <td style={{ padding: "12px 16px", textAlign: "center" }}>
                      <div style={{ display: "flex", gap: 4, justifyContent: "center" }}>
                        <button
                          onClick={() => setSelectedIntervention(intervention)}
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

      {/* ─── Modal détails intervention ─── */}
      {selectedIntervention && (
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
          onClick={() => setSelectedIntervention(null)}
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
              onClick={() => setSelectedIntervention(null)}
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
                    Intervention #{selectedIntervention.id.slice(0, 8)}
                  </h2>
                  <p style={{ fontSize: 13, color: "var(--text-3)", margin: "4px 0 0" }}>
                    {formatDateTime(selectedIntervention.date)}
                  </p>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <TypeBadge type={selectedIntervention.type} />
                  <StatusBadge status={selectedIntervention.statut} />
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
                      {selectedIntervention.clientNom}
                    </p>
                    <p style={{ fontSize: 12, color: "var(--text-3)", margin: 0 }}>
                      <Phone size={12} style={{ marginRight: 4 }} />
                      {selectedIntervention.clientTel}
                    </p>
                  </div>
                  <div style={{ fontSize: 12, color: "var(--text-3)" }}>
                    ID: {selectedIntervention.clientId}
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
                      {selectedIntervention.motoModele}
                    </p>
                    {selectedIntervention.motoImmatriculation && (
                      <p style={{ fontSize: 12, color: "var(--text-3)", margin: 0 }}>
                        {selectedIntervention.motoImmatriculation}
                      </p>
                    )}
                  </div>
                  <PriorityBadge priority={selectedIntervention.priorite} />
                </div>
              </div>

              {/* Problème */}
              <div
                style={{
                  background: "var(--bg)",
                  borderRadius: 10,
                  padding: "12px 16px",
                }}
              >
                <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  Problème
                </p>
                <p style={{ fontSize: 14, color: "var(--text-1)", margin: "4px 0 0" }}>
                  {selectedIntervention.probleme}
                </p>
              </div>

              {/* Commentaire */}
              {selectedIntervention.commentaire && (
                <div
                  style={{
                    background: "var(--bg)",
                    borderRadius: 10,
                    padding: "12px 16px",
                  }}
                >
                  <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                    Commentaire
                  </p>
                  <p style={{ fontSize: 13, color: "var(--text-1)", margin: "4px 0 0", fontStyle: "italic" }}>
                    "{selectedIntervention.commentaire}"
                  </p>
                </div>
              )}

              {/* Détails */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                <div>
                  <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Date de création</p>
                  <p style={{ fontSize: 13, color: "var(--text-1)", margin: 0 }}>{formatDate(selectedIntervention.date)}</p>
                </div>
                <div>
                  <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Date fin prévue</p>
                  <p style={{ fontSize: 13, color: "var(--text-1)", margin: 0 }}>
                    {selectedIntervention.dateFinPrevue ? formatDate(selectedIntervention.dateFinPrevue) : "N/A"}
                  </p>
                </div>
                {selectedIntervention.dateFinReelle && (
                  <div>
                    <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Date fin réelle</p>
                    <p style={{ fontSize: 13, color: "var(--text-1)", margin: 0 }}>
                      {formatDate(selectedIntervention.dateFinReelle)}
                    </p>
                  </div>
                )}
                <div>
                  <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Technicien</p>
                  <p style={{ fontSize: 13, color: "var(--text-1)", margin: 0 }}>
                    {selectedIntervention.technicienNom || "Non assigné"}
                  </p>
                </div>
              </div>

              {/* Pièces utilisées */}
              {selectedIntervention.piecesUtilisees && selectedIntervention.piecesUtilisees.length > 0 && (
                <div>
                  <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                    Pièces utilisées
                  </p>
                  <div style={{ marginTop: 8 }}>
                    {selectedIntervention.piecesUtilisees.map((piece, index) => (
                      <div
                        key={index}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          padding: "6px 8px",
                          borderBottom: index < selectedIntervention.piecesUtilisees!.length - 1 ? "1px solid var(--border)" : "none",
                          fontSize: 12,
                        }}
                      >
                        <span style={{ color: "var(--text-1)" }}>
                          {piece.nom}
                          {piece.reference && (
                            <span style={{ color: "var(--text-3)", marginLeft: 4 }}>({piece.reference})</span>
                          )}
                        </span>
                        <span style={{ color: "var(--text-2)" }}>
                          {piece.quantite} × {new Intl.NumberFormat("fr-FR").format(piece.prixUnitaire)} FCFA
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

// src/presentation/pages/sav/InterventionDetailPage.tsx
export const InterventionDetailPage = () => {
  return (
    <div>
      <h1>Détail de l'intervention</h1>
      {/* Détails de l'intervention */}
    </div>
  );
};

// src/presentation/pages/sav/InterventionCreatePage.tsx
export const InterventionCreatePage = () => {
  return (
    <div>
      <h1>Nouvelle intervention</h1>
      {/* Formulaire de création */}
    </div>
  );
};