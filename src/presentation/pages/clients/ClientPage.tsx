// src/presentation/pages/clients/ClientsPage.tsx
import { useEffect, useState, useMemo } from "react";
import {
  Search,
  Plus,
  Filter,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  User,
  Building2,
  Mail,
  Phone,
  MapPin,
  MoreVertical,
  Eye,
  Edit,
  Trash2,
  UserCheck,
  UserX,
  Download,
  RefreshCw,
  Users,
  UserPlus,
  Activity,
} from "lucide-react";
import { useClientStore } from "@/presentation/stores/clientStore";
import { Client } from "@/domain/models/Client";

// ─── Composants ──────────────────────────────────────────────────────────────

const StatusBadge = ({ status }: { status?: 'actif' | 'inactif' }) => {
  if (!status || status === 'actif') {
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
        <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--success)" }} />
        Actif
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
        background: "var(--danger-light)",
        color: "var(--danger)",
      }}
    >
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--danger)" }} />
      Inactif
    </span>
  );
};

const ClientTypeBadge = ({ type }: { type?: 'particulier' | 'entreprise' }) => {
  if (type === 'entreprise') {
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
        <Building2 size={12} />
        Entreprise
      </span>
    );
  }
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
        background: "var(--bg)",
        color: "var(--text-2)",
      }}
    >
      <User size={12} />
      Particulier
    </span>
  );
};

// ─── Page principale ──────────────────────────────────────────────────────────

export function ClientsPage() {
  const { clients, filtered, isLoading, error, searchQuery, fetchClients, search } =
    useClientStore();

  // État local
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    type: '' as 'particulier' | 'entreprise' | '',
    status: '' as 'actif' | 'inactif' | '',
    ville: '',
  });

  // Chargement initial
  useEffect(() => {
    fetchClients();
  }, []);

  // Réinitialiser la page quand les filtres changent
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, filters]);

  // Filtrage avancé
  const filteredClients = useMemo(() => {
    let result = filtered;

    if (filters.type) {
      result = result.filter((c) => c.typeClient === filters.type);
    }
    if (filters.status) {
      result = result.filter((c) => c.statut === filters.status);
    }
    if (filters.ville) {
      result = result.filter((c) =>
        c.ville.toLowerCase().includes(filters.ville.toLowerCase())
      );
    }

    return result;
  }, [filtered, filters]);

  // Pagination
  const totalItems = filteredClients.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const currentItems = filteredClients.slice(startIndex, endIndex);

  // Statistiques
  const stats = useMemo(() => {
    const total = clients.length;
    const actifs = clients.filter((c) => c.statut !== 'inactif').length;
    const entreprises = clients.filter((c) => c.typeClient === 'entreprise').length;
    return { total, actifs, entreprises, inactifs: total - actifs };
  }, [clients]);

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
    setFilters({ type: '', status: '', ville: '' });
    setShowFilters(false);
  };

  const handleViewClient = (client: Client) => {
    setSelectedClient(client);
  };

  // ─── Rendu ──────────────────────────────────────────────────────────────────

  if (isLoading && clients.length === 0) {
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
        <p style={{ color: "var(--text-2)" }}>Chargement des clients...</p>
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
        <div style={{ fontSize: 48, marginBottom: 8 }}>😕</div>
        <h2 style={{ color: "var(--text-1)" }}>Erreur de chargement</h2>
        <p style={{ color: "var(--text-2)", maxWidth: 400 }}>{error}</p>
        <button
          onClick={fetchClients}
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
            Clients
          </h1>
          <p style={{ fontSize: 13, color: "var(--text-3)", margin: "4px 0 0" }}>
            Gérez votre base de clients
          </p>
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button
            onClick={() => fetchClients()}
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
            Nouveau client
          </button>
        </div>
      </div>

      {/* ─── Statistiques ─── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          gap: 12,
        }}
      >
        {[
          { label: "Total clients", value: stats.total, icon: <Users size={18} />, color: "var(--brand)" },
          { label: "Actifs", value: stats.actifs, icon: <UserCheck size={18} />, color: "var(--success)" },
          { label: "Inactifs", value: stats.inactifs, icon: <UserX size={18} />, color: "var(--danger)" },
          { label: "Entreprises", value: stats.entreprises, icon: <Building2 size={18} />, color: "var(--warning)" },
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
              placeholder="Rechercher un client..."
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
            {(filters.type || filters.status || filters.ville) && (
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

            {(filters.type || filters.status || filters.ville) && (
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
                <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  Client
                </th>
                <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  Contact
                </th>
                <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  Localisation
                </th>
                <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-3)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  Type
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
                  <td colSpan={6} style={{ padding: "48px 16px", textAlign: "center", color: "var(--text-3)" }}>
                    <div style={{ fontSize: 40, marginBottom: 8 }}>👤</div>
                    <p style={{ fontSize: 14, margin: 0 }}>Aucun client trouvé</p>
                    <p style={{ fontSize: 12, margin: "4px 0 0" }}>
                      {searchQuery || filters.type || filters.status || filters.ville
                        ? "Essayez de modifier vos filtres"
                        : "Commencez par ajouter un nouveau client"}
                    </p>
                  </td>
                </tr>
              ) : (
                currentItems.map((client, index) => (
                  <tr
                    key={client.id}
                    style={{
                      borderBottom:
                        index < currentItems.length - 1 ? "1px solid var(--border)" : "none",
                      transition: "background 0.15s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "var(--bg)")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                  >
                    {/* Client */}
                    <td style={{ padding: "12px 16px" }}>
                      <div>
                        <div style={{ fontWeight: 600, color: "var(--text-1)" }}>
                          {client.nom} {client.prenom}
                        </div>
                        <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 2 }}>
                          ID: {client.id.slice(0, 8)}
                        </div>
                      </div>
                    </td>

                    {/* Contact */}
                    <td style={{ padding: "12px 16px" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: "var(--text-1)" }}>
                          <Mail size={13} color="var(--text-3)" />
                          {client.email}
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: "var(--text-1)" }}>
                          <Phone size={13} color="var(--text-3)" />
                          {client.telephone}
                        </div>
                      </div>
                    </td>

                    {/* Localisation */}
                    <td style={{ padding: "12px 16px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: "var(--text-1)" }}>
                        <MapPin size={13} color="var(--text-3)" />
                        {client.ville}
                      </div>
                      {client.adresse && (
                        <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 2 }}>
                          {client.adresse}
                        </div>
                      )}
                    </td>

                    {/* Type */}
                    <td style={{ padding: "12px 16px", textAlign: "center" }}>
                      <ClientTypeBadge type={client.typeClient} />
                    </td>

                    {/* Statut */}
                    <td style={{ padding: "12px 16px", textAlign: "center" }}>
                      <StatusBadge status={client.statut} />
                    </td>

                    {/* Actions */}
                    <td style={{ padding: "12px 16px", textAlign: "center" }}>
                      <div style={{ display: "flex", gap: 4, justifyContent: "center" }}>
                        <button
                          onClick={() => handleViewClient(client)}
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

      {/* ─── Modal détails client ─── */}
      {selectedClient && (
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
          onClick={() => setSelectedClient(null)}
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
              onClick={() => setSelectedClient(null)}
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
              <h2 style={{ fontSize: 20, fontWeight: 700, color: "var(--text-1)", margin: 0 }}>
                {selectedClient.nom} {selectedClient.prenom}
              </h2>
              <p style={{ fontSize: 13, color: "var(--text-3)", margin: "4px 0 0" }}>
                ID: {selectedClient.id}
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div>
                  <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Email</p>
                  <p style={{ fontSize: 14, color: "var(--text-1)", margin: "2px 0 0" }}>{selectedClient.email}</p>
                </div>
                <div>
                  <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Téléphone</p>
                  <p style={{ fontSize: 14, color: "var(--text-1)", margin: "2px 0 0" }}>{selectedClient.telephone}</p>
                </div>
              </div>

              <div>
                <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Adresse</p>
                <p style={{ fontSize: 14, color: "var(--text-1)", margin: "2px 0 0" }}>
                  {selectedClient.adresse}, {selectedClient.ville}
                </p>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div>
                  <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Type</p>
                  <ClientTypeBadge type={selectedClient.typeClient} />
                </div>
                <div>
                  <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Statut</p>
                  <StatusBadge status={selectedClient.statut} />
                </div>
              </div>

              <div>
                <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Date de création</p>
                <p style={{ fontSize: 14, color: "var(--text-1)", margin: "2px 0 0" }}>
                  {new Date(selectedClient.dateCreation).toLocaleDateString('fr-FR', {
                    day: '2-digit',
                    month: 'long',
                    year: 'numeric',
                  })}
                </p>
              </div>

              {selectedClient.numeroPiece && (
                <div>
                  <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Numéro de pièce</p>
                  <p style={{ fontSize: 14, color: "var(--text-1)", margin: "2px 0 0" }}>
                    {selectedClient.numeroPiece}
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

// src/presentation/pages/clients/ClientDetailPage.tsx
export const ClientDetailPage = () => {
  return (
    <div>
      <h1>Détail du client</h1>
      {/* Détails du client */}
    </div>
  );
};

// src/presentation/pages/clients/ClientCreatePage.tsx
export const ClientCreatePage = () => {
  return (
    <div>
      <h1>Nouveau client</h1>
      {/* Formulaire de création */}
    </div>
  );
};