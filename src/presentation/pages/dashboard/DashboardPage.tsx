// src/presentation/pages/dashboard/DashboardPage.tsx
// npm install recharts date-fns

import { useMemo, useEffect } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  Bike,
  FileSignature,
  AlertTriangle,
  Clock,
  CheckCircle,
  XCircle,
  ArrowUpRight,
  ArrowDownRight,
  RefreshCw,
  Users,
  Store,
} from "lucide-react";

// ─── Imports du store ──────────────────────────────────────────────────────
import { DashboardStats, KPI } from "@/domain/models/Others";
import { useDashboardStore } from "@/presentation/stores/dashboardStore";

// ─── Types ────────────────────────────────────────────────────────────────────

interface KpiCardProps {
  label: string;
  value: string | number;
  sub?: string;
  trend?: number;
  status?: "ok" | "warning" | "danger";
  icon: React.ReactNode;
  accent: string;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

const fmt = (n: number) =>
  new Intl.NumberFormat("fr-FR").format(n);

const fmtCA = (n: number) => {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)} M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)} k`;
  return String(n);
};

const retardColor = (jours: number) => {
  if (jours >= 30) return "var(--danger)";
  if (jours >= 10) return "var(--warning)";
  return "var(--success)";
};

const retardBg = (jours: number) => {
  if (jours >= 30) return "var(--danger-light)";
  if (jours >= 10) return "var(--warning-light)";
  return "var(--success-light)";
};

// ─── Sous-composants ──────────────────────────────────────────────────────────

function KpiCard({ label, value, sub, trend, status, icon, accent }: KpiCardProps) {
  const isUp = trend !== undefined && trend >= 0;
  return (
    <div
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-xl, 16px)",
        padding: "20px 24px",
        display: "flex",
        flexDirection: "column",
        gap: 12,
        position: "relative",
        overflow: "hidden",
        minWidth: 0,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          background: accent,
          borderRadius: "var(--radius-xl) var(--radius-xl) 0 0",
        }}
      />

      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
        <span
          style={{
            fontSize: 12,
            fontWeight: 600,
            color: "var(--text-3)",
            textTransform: "uppercase",
            letterSpacing: "0.07em",
          }}
        >
          {label}
        </span>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            background: `${accent}18`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: accent,
            flexShrink: 0,
          }}
        >
          {icon}
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "flex-end", gap: 10 }}>
        <span
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: "var(--text-1)",
            lineHeight: 1,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {value}
        </span>
        {status && (
          <span style={{ marginBottom: 2 }}>
            {status === "ok" && <CheckCircle size={18} color="var(--success)" />}
            {status === "warning" && <AlertTriangle size={18} color="var(--warning)" />}
            {status === "danger" && <XCircle size={18} color="var(--danger)" />}
          </span>
        )}
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {sub && (
          <span style={{ fontSize: 12, color: "var(--text-3)" }}>{sub}</span>
        )}
        {trend !== undefined && (
          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: 3,
              fontSize: 12,
              fontWeight: 600,
              color: isUp ? "var(--success)" : "var(--danger)",
              marginLeft: "auto",
            }}
          >
            {isUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
            {Math.abs(trend)}% vs mois préc.
          </span>
        )}
      </div>
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2
      style={{
        fontSize: 13,
        fontWeight: 700,
        color: "var(--text-2)",
        textTransform: "uppercase",
        letterSpacing: "0.08em",
        margin: "0 0 16px",
        display: "flex",
        alignItems: "center",
        gap: 8,
      }}
    >
      {children}
    </h2>
  );
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: 10,
        padding: "10px 14px",
        fontSize: 13,
        boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
      }}
    >
      <p style={{ fontWeight: 600, marginBottom: 6, color: "var(--text-1)" }}>{label}</p>
      {payload.map((p: any) => (
        <p key={p.dataKey} style={{ color: p.color, margin: "2px 0" }}>
          {p.name} : <strong>{typeof p.value === "number" && p.dataKey === "ca"
            ? `${fmt(p.value)} FCFA`
            : p.value}</strong>
        </p>
      ))}
    </div>
  );
};

// ─── Page principale ──────────────────────────────────────────────────────────

export function DashboardPage() {
  const {
    stats,
    kpis,
    isLoading,
    isLoadingStats,
    isLoadingKPIs,
    error,
    lastUpdated,
    refreshDashboard,
  } = useDashboardStore();

  useEffect(() => {
    refreshDashboard();
  }, []);

  // ── Transformation des données ──
  const dashboardData = useMemo(() => {
    if (!stats) return null;

    return {
      // Activité commerciale
      chiffreAffairesMois: stats.chiffreAffairesMois || 0,
      nombreVentesMois: stats.nombreVentesMois || 0,
      panierMoyen: stats.nombreVentesMois > 0 
        ? Math.round(stats.chiffreAffairesMois / stats.nombreVentesMois) 
        : 0,
      evolutionCA: stats.evolutionCA || 0,
      evolutionVentes: stats.evolutionVentes || 0,

      // Stock
      motosDisponibles: stats.motosDisponibles || 0,
      motosEnStock: stats.motosEnStock || 0,
      alertesStockFaible: stats.alertesStockFaible || [],
      
      // Leasing
      contratsActifs: stats.contratsActifs || 0,
      contratsTotal: stats.contratsTotal || 0,
      encaissements: stats.encaissements || 0,
      clientsEnRetard: stats.clientsEnRetard || [],
      
      // Tendances
      ventesParMois: stats.ventesParMois || [],
      topMotos: stats.topMotos || [],
      topCommerciaux: stats.topCommerciaux || [],
    };
  }, [stats]);

  // ── Gestion du chargement ──
  if (isLoading && !stats) {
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
        <p style={{ color: "var(--text-2)" }}>Chargement du tableau de bord...</p>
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
        <AlertTriangle size={48} color="var(--danger)" />
        <h2 style={{ color: "var(--text-1)" }}>Erreur de chargement</h2>
        <p style={{ color: "var(--text-2)", maxWidth: 400 }}>{error}</p>
        <button
          onClick={refreshDashboard}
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

  if (!dashboardData || !stats) {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "60vh",
          color: "var(--text-2)",
        }}
      >
        Aucune donnée disponible
      </div>
    );
  }

  const {
    chiffreAffairesMois,
    nombreVentesMois,
    panierMoyen,
    evolutionCA,
    evolutionVentes,
    motosDisponibles,
    motosEnStock,
    alertesStockFaible,
    contratsActifs,
    contratsTotal,
    encaissements,
    clientsEnRetard,
    ventesParMois,
    topMotos,
    topCommerciaux,
  } = dashboardData;

  // Statistiques pour les KPIs du stock
  const stockCritique = alertesStockFaible.filter(a => a.stock <= 3).length;
  const stockStatus = stockCritique >= 3 ? "danger" : stockCritique >= 1 ? "warning" : "ok";

  // Statistiques leasing
  const totalRetard = clientsEnRetard.reduce((s, c) => s + c.montantDu, 0);
  const retardGrave = clientsEnRetard.filter((c) => c.joursRetard >= 30).length;

  // Dernier mois pour les tendances
  const dernierMois = ventesParMois[ventesParMois.length - 1];
  const avantDernierMois = ventesParMois[ventesParMois.length - 2];

  return (
    <div
      style={{
        padding: "24px 28px",
        maxWidth: 1280,
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        gap: 32,
      }}
    >
      {/* ── En-tête ── */}
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
        <div>
          <p style={{ fontSize: 12, color: "var(--text-3)", margin: 0, marginBottom: 4 }}>
            {lastUpdated || "Mise à jour en cours..."}
            {(isLoadingStats || isLoadingKPIs) && (
              <span style={{ marginLeft: 8, color: "var(--brand)" }}>
                · <RefreshCw size={12} className="animate-spin" style={{ display: "inline" }} />
              </span>
            )}
          </p>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: "var(--text-1)", margin: 0 }}>
            Vue d'ensemble
          </h1>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <button
            onClick={refreshDashboard}
            disabled={isLoadingStats || isLoadingKPIs}
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: 8,
              padding: "6px 14px",
              fontSize: 12,
              fontWeight: 500,
              color: "var(--text-2)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 6,
              transition: "all 0.2s",
            }}
          >
            <RefreshCw size={14} className={isLoadingStats || isLoadingKPIs ? "animate-spin" : ""} />
            Rafraîchir
          </button>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              background: "var(--success-light)",
              color: "var(--success)",
              borderRadius: 20,
              padding: "5px 12px",
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--success)" }} />
            Données en direct
          </div>
        </div>
      </div>

      {/* ── SECTION 1 : Activité commerciale ── */}
      <section>
        <SectionTitle>
          <TrendingUp size={15} color="var(--brand)" />
          Activité commerciale
        </SectionTitle>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 16,
            marginBottom: 20,
          }}
        >
          <KpiCard
            label="Chiffre d'affaires"
            value={`${fmtCA(chiffreAffairesMois)} FCFA`}
            sub="Ce mois"
            trend={evolutionCA}
            icon={<TrendingUp size={18} />}
            accent="#4F6CF7"
          />
          <KpiCard
            label="Motos vendues"
            value={nombreVentesMois}
            sub="Ce mois"
            trend={evolutionVentes}
            icon={<Bike size={18} />}
            accent="#10B981"
          />
          <KpiCard
            label="Panier moyen"
            value={`${fmtCA(panierMoyen)} FCFA`}
            sub="par vente"
            icon={<FileSignature size={18} />}
            accent="#8B5CF6"
          />
        </div>

        {/* Graphique CA mensuel */}
        <div
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-xl, 16px)",
            padding: "20px 24px",
          }}
        >
          <p style={{ fontSize: 13, fontWeight: 600, color: "var(--text-2)", margin: "0 0 16px" }}>
            Évolution mensuelle — CA & ventes
          </p>
          {ventesParMois.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={ventesParMois} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradCA" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4F6CF7" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#4F6CF7" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="mois" tick={{ fontSize: 11, fill: "var(--text-3)" }} axisLine={false} tickLine={false} />
                <YAxis
                  yAxisId="ca"
                  tickFormatter={(v) => fmtCA(v)}
                  tick={{ fontSize: 11, fill: "var(--text-3)" }}
                  axisLine={false}
                  tickLine={false}
                  width={54}
                />
                <YAxis
                  yAxisId="ventes"
                  orientation="right"
                  tick={{ fontSize: 11, fill: "var(--text-3)" }}
                  axisLine={false}
                  tickLine={false}
                  width={32}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  yAxisId="ca"
                  type="monotone"
                  dataKey="ca"
                  name="CA"
                  stroke="#4F6CF7"
                  strokeWidth={2}
                  fill="url(#gradCA)"
                  dot={false}
                  activeDot={{ r: 5, fill: "#4F6CF7" }}
                />
                <Area
                  yAxisId="ventes"
                  type="monotone"
                  dataKey="ventes"
                  name="Ventes"
                  stroke="#10B981"
                  strokeWidth={2}
                  fill="none"
                  dot={false}
                  activeDot={{ r: 5, fill: "#10B981" }}
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div style={{ textAlign: "center", padding: 40, color: "var(--text-3)" }}>
              Aucune donnée mensuelle disponible
            </div>
          )}
        </div>
      </section>

      {/* ── SECTION 2 : Top Motos ── */}
      <section>
        <SectionTitle>
          <Store size={15} color="var(--brand)" />
          Top 5 motos les plus vendues
        </SectionTitle>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 12,
          }}
        >
          {topMotos.map((moto, index) => (
            <div
              key={moto.id}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: 12,
                padding: "16px 20px",
                display: "flex",
                alignItems: "center",
                gap: 12,
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  background: `var(--brand-light)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 700,
                  fontSize: 14,
                  color: "var(--brand)",
                }}
              >
                #{index + 1}
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 13, fontWeight: 600, color: "var(--text-1)", margin: 0 }}>
                  {moto.modele}
                </p>
                <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>
                  {moto.quantiteVendue} vendues · {fmtCA(moto.ca)} FCFA
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SECTION 3 : Stock + Leasing côte à côte ── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: 24,
          alignItems: "start",
        }}
      >
        {/* ── STOCK MOTOS ── */}
        <section>
          <SectionTitle>
            <Bike size={15} color="var(--brand)" />
            Stock motos
          </SectionTitle>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
            <KpiCard
              label="Disponibles"
              value={motosDisponibles}
              sub={`${motosEnStock} unités en stock`}
              status={stockStatus}
              icon={<Bike size={18} />}
              accent="#10B981"
            />
            <KpiCard
              label="Alertes stock"
              value={stockCritique}
              sub="modèles critiques"
              status={stockCritique > 0 ? "danger" : "ok"}
              icon={<AlertTriangle size={18} />}
              accent="#EF4444"
            />
          </div>

          {/* Alertes stock */}
          {alertesStockFaible.length > 0 && (
            <div
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-xl, 16px)",
                padding: "16px 20px",
              }}
            >
              <p style={{ fontSize: 13, fontWeight: 600, color: "var(--text-2)", margin: "0 0 12px" }}>
                ⚠️ Alertes stock faible
              </p>
              {alertesStockFaible.map((alerte) => (
                <div
                  key={alerte.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "8px 0",
                    borderBottom: "1px solid var(--border)",
                  }}
                >
                  <span style={{ fontSize: 12, color: "var(--text-1)" }}>{alerte.modele}</span>
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      color: alerte.stock === 0 ? "var(--danger)" : "var(--warning)",
                    }}
                  >
                    {alerte.stock === 0 ? "Rupture" : `${alerte.stock} unités`}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* ── LEASING ── */}
        <section>
          <SectionTitle>
            <FileSignature size={15} color="var(--brand)" />
            Leasing
          </SectionTitle>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
            <KpiCard
              label="Contrats actifs"
              value={contratsActifs}
              sub={`${contratsTotal} au total`}
              icon={<FileSignature size={18} />}
              accent="#8B5CF6"
            />
            <KpiCard
              label="Encaissements"
              value={`${fmtCA(encaissements)} FCFA`}
              sub="Total encaissé"
              icon={<TrendingUp size={18} />}
              accent="#10B981"
            />
          </div>

          {/* Clients en retard */}
          <div
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-xl, 16px)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                padding: "14px 20px",
                borderBottom: "1px solid var(--border)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <p style={{ fontSize: 13, fontWeight: 600, color: "var(--text-2)", margin: 0 }}>
                Clients en retard
              </p>
              <span
                style={{
                  background: retardGrave >= 2 ? "var(--danger-light)" : "var(--warning-light)",
                  color: retardGrave >= 2 ? "var(--danger)" : "var(--warning)",
                  fontSize: 11,
                  fontWeight: 700,
                  padding: "3px 9px",
                  borderRadius: 20,
                }}
              >
                {clientsEnRetard.length} clients · {fmt(totalRetard)} FCFA
              </span>
            </div>

            {clientsEnRetard.length > 0 ? (
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5 }}>
                  <thead>
                    <tr style={{ background: "var(--bg)", borderBottom: "1px solid var(--border)" }}>
                      <th style={{ padding: "8px 16px", textAlign: "left", fontWeight: 600, color: "var(--text-3)", fontSize: 11 }}>
                        Client
                      </th>
                      <th style={{ padding: "8px 16px", textAlign: "left", fontWeight: 600, color: "var(--text-3)", fontSize: 11 }}>
                        Retard
                      </th>
                      <th style={{ padding: "8px 16px", textAlign: "right", fontWeight: 600, color: "var(--text-3)", fontSize: 11 }}>
                        Montant dû
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {clientsEnRetard
                      .sort((a, b) => b.joursRetard - a.joursRetard)
                      .map((client, i) => (
                        <tr
                          key={client.id}
                          style={{
                            borderBottom: i < clientsEnRetard.length - 1 ? "1px solid var(--border)" : "none",
                          }}
                        >
                          <td style={{ padding: "10px 16px", fontWeight: 500, color: "var(--text-1)" }}>
                            {client.nom}
                          </td>
                          <td style={{ padding: "10px 16px" }}>
                            <span
                              style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 4,
                                background: retardBg(client.joursRetard),
                                color: retardColor(client.joursRetard),
                                borderRadius: 20,
                                padding: "3px 9px",
                                fontWeight: 600,
                                fontSize: 11.5,
                              }}
                            >
                              <Clock size={11} />
                              {client.joursRetard}j
                            </span>
                          </td>
                          <td
                            style={{
                              padding: "10px 16px",
                              fontWeight: 600,
                              color: "var(--text-1)",
                              textAlign: "right",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {fmt(client.montantDu)} FCFA
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div style={{ textAlign: "center", padding: 30, color: "var(--text-3)" }}>
                <CheckCircle size={24} color="var(--success)" style={{ marginBottom: 8 }} />
                <p>Aucun client en retard</p>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* ── SECTION 4 : Top Commerciaux ── */}
      <section>
        <SectionTitle>
          <Users size={15} color="var(--brand)" />
          Top 5 commerciaux
        </SectionTitle>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 12,
          }}
        >
          {topCommerciaux.map((commercial, index) => (
            <div
              key={commercial.id}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: 12,
                padding: "16px 20px",
                display: "flex",
                alignItems: "center",
                gap: 12,
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  background: index === 0 ? "var(--brand)" : "var(--brand-light)",
                  color: index === 0 ? "white" : "var(--brand)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 700,
                  fontSize: 14,
                }}
              >
                #{index + 1}
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 13, fontWeight: 600, color: "var(--text-1)", margin: 0 }}>
                  {commercial.nom}
                </p>
                <p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>
                  {commercial.ventes} ventes · {fmtCA(commercial.ca)} FCFA
                </p>
              </div>
              {index === 0 && (
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: "var(--brand)",
                    background: "var(--brand-light)",
                    padding: "2px 10px",
                    borderRadius: 12,
                  }}
                >
                  🏆 Top
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin {
          animation: spin 1s linear infinite;
        }
        @media (max-width: 640px) {
          .dashboard-root {
            padding: 16px !important;
          }
        }
      `}</style>
    </div>
  );
}