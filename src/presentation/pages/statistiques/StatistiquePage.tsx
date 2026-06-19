// src/presentation/pages/statistiques/StatistiquesPage.tsx

import { useState, useEffect, useMemo } from "react";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  Bike,
  Calendar,
  Download,
  Filter,
  ChevronDown,
  BarChart3,
  PieChart,
  LineChart as LineChartIcon,
  RefreshCw,
  AlertTriangle,
  Store,
  FileSignature,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle,
  XCircle,
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart as RePieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  ComposedChart,
} from "recharts";
import { useDashboardStore } from "@/presentation/stores/dashboardStore";

// Types
interface StatCard {
  title: string;
  value: string | number;
  change: number;
  icon: React.ReactNode;
  color: string;
  subtitle?: string;
}

interface ChartDataPoint {
  month: string;
  ventes: number;
  revenus: number;
  clients: number;
  motos: number;
}

const COLORS = ["#CC2B2B", "#E67E22", "#2ECC71", "#3498DB", "#9B59B6", "#8B5CF6"];

export const StatistiquesPage = () => {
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

  const [selectedPeriod, setSelectedPeriod] = useState("year");
  const [selectedView, setSelectedView] = useState("overview");
  const [selectedMetric, setSelectedMetric] = useState("revenus");

  useEffect(() => {
    refreshDashboard();
  }, []);

  // Transformation des données du store pour les graphiques
  const chartData = useMemo((): ChartDataPoint[] => {
    if (!stats?.ventesParMois || stats.ventesParMois.length === 0) {
      // Données fictives de secours
      return [
        { month: "Jan", ventes: 65, revenus: 45000, clients: 120, motos: 45 },
        { month: "Fév", ventes: 78, revenus: 52000, clients: 145, motos: 52 },
        { month: "Mar", ventes: 90, revenus: 68000, clients: 168, motos: 65 },
        { month: "Avr", ventes: 85, revenus: 62000, clients: 155, motos: 58 },
        { month: "Mai", ventes: 95, revenus: 72000, clients: 180, motos: 72 },
        { month: "Juin", ventes: 110, revenus: 85000, clients: 210, motos: 85 },
        { month: "Juil", ventes: 105, revenus: 78000, clients: 195, motos: 78 },
        { month: "Aoû", ventes: 120, revenus: 92000, clients: 230, motos: 92 },
        { month: "Sep", ventes: 115, revenus: 88000, clients: 215, motos: 88 },
        { month: "Oct", ventes: 130, revenus: 98000, clients: 245, motos: 98 },
        { month: "Nov", ventes: 125, revenus: 95000, clients: 235, motos: 95 },
        { month: "Déc", ventes: 140, revenus: 105000, clients: 260, motos: 105 },
      ];
    }

    return stats.ventesParMois.map((item) => ({
      month: item.mois || "Jan",
      ventes: item.ventes || 0,
      revenus: item.ca || 0,
      clients: Math.round((item.ventes || 0) * 1.8),
      motos: item.ventes || 0,
    }));
  }, [stats]);

  // Données pour le graphique en secteurs (distribution des activités)
  const pieData = useMemo(() => {
    if (!stats) {
      return [
        { name: "Ventes", value: 450, color: "#CC2B2B" },
        { name: "Leasing", value: 280, color: "#E67E22" },
        { name: "SAV", value: 180, color: "#2ECC71" },
        { name: "Pièces", value: 120, color: "#3498DB" },
      ];
    }

    const totalVentes = stats.nombreVentesMois || 1;
    const totalContrats = stats.contratsActifs || 0;
    const totalStock = stats.motosEnStock || 0;
    const totalClients = stats.clientsEnRetard?.length || 0;

    return [
      { name: "Ventes", value: Math.round(totalVentes * 0.35), color: "#CC2B2B" },
      { name: "Leasing", value: Math.round(totalContrats * 0.3), color: "#E67E22" },
      { name: "SAV", value: Math.round(totalStock * 0.2), color: "#2ECC71" },
      { name: "Pièces", value: Math.round(totalClients * 0.15) + 50, color: "#3498DB" },
    ];
  }, [stats]);

  // Données des régions (à partir des données du store ou fictives)
  const regionData = useMemo(() => {
    if (!stats?.topCommerciaux) {
      return [
        { name: "Ile-de-France", value: 320 },
        { name: "Auvergne-Rhône-Alpes", value: 210 },
        { name: "Nouvelle-Aquitaine", value: 180 },
        { name: "Occitanie", value: 160 },
        { name: "Hauts-de-France", value: 140 },
      ];
    }

    return stats.topCommerciaux.map((commercial, index) => ({
      name: commercial.nom || `Région ${index + 1}`,
      value: commercial.ventes || Math.round(Math.random() * 200 + 100),
    }));
  }, [stats]);

  // Calcul des statistiques pour les cartes
  const statCards = useMemo((): StatCard[] => {
    if (!stats) {
      return [
        {
          title: "Chiffre d'affaires",
          value: "892 450 €",
          change: 12.5,
          icon: <DollarSign size={20} />,
          color: "var(--brand)",
        },
        {
          title: "Clients actifs",
          value: "1 847",
          change: 8.3,
          icon: <Users size={20} />,
          color: "#3498DB",
        },
        {
          title: "Ventes totales",
          value: "1 258",
          change: 15.7,
          icon: <Bike size={20} />,
          color: "#2ECC71",
        },
        {
          title: "Taux de conversion",
          value: "24.6%",
          change: -2.1,
          icon: <TrendingUp size={20} />,
          color: "#E67E22",
        },
      ];
    }

    const ca = stats.chiffreAffairesMois || 0;
    const ventes = stats.nombreVentesMois || 0;
    const contrats = stats.contratsActifs || 0;
    const stock = stats.motosEnStock || 0;

    return [
      {
        title: "Chiffre d'affaires",
        value: `${new Intl.NumberFormat('fr-FR').format(ca)} €`,
        change: stats.evolutionCA || 0,
        icon: <DollarSign size={20} />,
        color: "var(--brand)",
        subtitle: `Panier moyen: ${new Intl.NumberFormat('fr-FR').format(Math.round(ca / (ventes || 1)))} €`,
      },
      {
        title: "Clients actifs",
        value: stats.clientsEnRetard?.length || 0,
        change: 8.3,
        icon: <Users size={20} />,
        color: "#3498DB",
        subtitle: `${stats.contratsActifs || 0} contrats actifs`,
      },
      {
        title: "Ventes totales",
        value: ventes,
        change: stats.evolutionVentes || 0,
        icon: <Bike size={20} />,
        color: "#2ECC71",
        subtitle: `${stock} motos en stock`,
      },
      {
        title: "Taux de conversion",
        value: `${Math.round((ventes / ((stats.clientsEnRetard?.length || 1) + ventes)) * 100)}%`,
        change: -2.1,
        icon: <TrendingUp size={20} />,
        color: "#E67E22",
        subtitle: "Objectif: 30%",
      },
    ];
  }, [stats]);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div
          style={{
            background: "var(--surface)",
            padding: "12px 16px",
            borderRadius: "var(--radius-md)",
            border: "1px solid var(--border)",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
        >
          <p
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: "var(--text-1)",
              margin: "0 0 4px",
            }}
          >
            {label}
          </p>
          {payload.map((entry: any, index: number) => (
            <p
              key={index}
              style={{
                fontSize: 12,
                color: "var(--text-2)",
                margin: "2px 0",
              }}
            >
              <span style={{ color: entry.color }}>●</span> {entry.name}:{" "}
              {typeof entry.value === "number"
                ? entry.value.toLocaleString()
                : entry.value}
              {entry.name === "Revenus" || entry.name === "CA" ? " €" : ""}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  if (isLoading && !stats) {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "60vh",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              width: 48,
              height: 48,
              border: "4px solid var(--border)",
              borderTopColor: "var(--brand)",
              borderRadius: "50%",
              animation: "spin 1s linear infinite",
              margin: "0 auto 16px",
            }}
          />
          <p style={{ color: "var(--text-2)", fontSize: 14 }}>
            Chargement des statistiques...
          </p>
        </div>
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

  return (
    <div style={{ maxWidth: 1400, margin: "0 auto", padding: "24px 28px" }}>
      {/* Header */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 16,
          marginBottom: 24,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <div>
            <h1
              style={{
                fontSize: 24,
                fontWeight: 700,
                color: "var(--text-1)",
                margin: 0,
              }}
            >
              Statistiques avancées
            </h1>
            <p
              style={{
                fontSize: 13,
                color: "var(--text-3)",
                margin: "4px 0 0",
              }}
            >
              Analyse approfondie des performances et tendances
              {lastUpdated && (
                <span style={{ marginLeft: 12, fontSize: 11 }}>
                  · Mis à jour le {lastUpdated}
                </span>
              )}
              {(isLoadingStats || isLoadingKPIs) && (
                <span style={{ marginLeft: 8, color: "var(--brand)" }}>
                  · <RefreshCw size={12} className="animate-spin" style={{ display: "inline" }} />
                </span>
              )}
            </p>
          </div>

          <div
            style={{
              display: "flex",
              gap: 8,
              flexWrap: "wrap",
            }}
          >
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              style={{
                padding: "8px 32px 8px 12px",
                borderRadius: "var(--radius-md)",
                border: "1px solid var(--border)",
                background: "var(--surface)",
                color: "var(--text-1)",
                fontSize: 12,
                cursor: "pointer",
                appearance: "none",
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23666' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`,
                backgroundRepeat: "no-repeat",
                backgroundPosition: "right 10px center",
              }}
            >
              <option value="week">Cette semaine</option>
              <option value="month">Ce mois</option>
              <option value="quarter">Ce trimestre</option>
              <option value="year" selected>
                Cette année
              </option>
            </select>

            <button
              onClick={refreshDashboard}
              disabled={isLoadingStats || isLoadingKPIs}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                padding: "8px 14px",
                borderRadius: "var(--radius-md)",
                border: "1px solid var(--border)",
                background: "var(--surface)",
                color: "var(--text-2)",
                fontSize: 12,
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
            >
              <RefreshCw
                size={16}
                className={isLoadingStats || isLoadingKPIs ? "animate-spin" : ""}
              />
              Rafraîchir
            </button>

            <button
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                padding: "8px 14px",
                borderRadius: "var(--radius-md)",
                border: "1px solid var(--border)",
                background: "var(--surface)",
                color: "var(--text-2)",
                fontSize: 12,
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
            >
              <Download size={16} />
              Exporter
            </button>
          </div>
        </div>

        {/* View selector */}
        <div
          style={{
            display: "flex",
            gap: 4,
            padding: 4,
            background: "var(--surface-2)",
            borderRadius: "var(--radius-md)",
            width: "fit-content",
          }}
        >
          {[
            {
              id: "overview",
              label: "Vue d'ensemble",
              icon: <BarChart3 size={16} />,
            },
            {
              id: "trends",
              label: "Tendances",
              icon: <LineChartIcon size={16} />,
            },
            {
              id: "distribution",
              label: "Distribution",
              icon: <PieChart size={16} />,
            },
          ].map((view) => (
            <button
              key={view.id}
              onClick={() => setSelectedView(view.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                padding: "6px 14px",
                borderRadius: "var(--radius-sm)",
                border: "none",
                background:
                  selectedView === view.id ? "var(--surface)" : "transparent",
                color:
                  selectedView === view.id ? "var(--text-1)" : "var(--text-3)",
                fontSize: 12,
                fontWeight: 500,
                cursor: "pointer",
                transition: "all 0.2s ease",
                boxShadow:
                  selectedView === view.id
                    ? "0 1px 3px rgba(0,0,0,0.1)"
                    : "none",
              }}
            >
              {view.icon}
              {view.label}
            </button>
          ))}
        </div>
      </div>

      {/* Stat Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 16,
          marginBottom: 24,
        }}
      >
        {statCards.map((stat, index) => (
          <div
            key={index}
            style={{
              padding: "16px 20px",
              background: "var(--surface)",
              borderRadius: "var(--radius-md)",
              border: "1px solid var(--border)",
              transition: "all 0.2s ease",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: 3,
                background: stat.color,
              }}
            />
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: 8,
              }}
            >
              <div
                style={{
                  padding: 8,
                  borderRadius: "var(--radius-sm)",
                  background: `${stat.color}15`,
                  color: stat.color,
                }}
              >
                {stat.icon}
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                  color: stat.change >= 0 ? "#2ECC71" : "#E74C3C",
                  fontSize: 12,
                  fontWeight: 600,
                }}
              >
                {stat.change >= 0 ? (
                  <TrendingUp size={14} />
                ) : (
                  <TrendingDown size={14} />
                )}
                {Math.abs(stat.change)}%
              </div>
            </div>
            <p
              style={{
                fontSize: 20,
                fontWeight: 700,
                color: "var(--text-1)",
                margin: 0,
              }}
            >
              {stat.value}
            </p>
            <p
              style={{
                fontSize: 12,
                color: "var(--text-3)",
                margin: "4px 0 0",
              }}
            >
              {stat.title}
            </p>
            {stat.subtitle && (
              <p
                style={{
                  fontSize: 11,
                  color: "var(--text-4)",
                  margin: "4px 0 0",
                }}
              >
                {stat.subtitle}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(450px, 1fr))",
          gap: 20,
        }}
      >
        {/* Chart 1: Évolution des revenus (Area Chart) */}
        <div
          style={{
            padding: 20,
            background: "var(--surface)",
            borderRadius: "var(--radius-md)",
            border: "1px solid var(--border)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 16,
            }}
          >
            <div>
              <h3
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: "var(--text-1)",
                  margin: 0,
                }}
              >
                Évolution des revenus
              </h3>
              <p
                style={{
                  fontSize: 11,
                  color: "var(--text-3)",
                  margin: "4px 0 0",
                }}
              >
                Revenus mensuels sur l'année
              </p>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 4,
                fontSize: 11,
                color: "var(--text-2)",
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "var(--brand)",
                }}
              />
              Revenus
            </div>
          </div>
          <div style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient
                    id="colorRevenue"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="5%"
                      stopColor="#CC2B2B"
                      stopOpacity={0.3}
                    />
                    <stop
                      offset="95%"
                      stopColor="#CC2B2B"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="var(--border)"
                />
                <XAxis
                  dataKey="month"
                  stroke="var(--text-3)"
                  fontSize={11}
                />
                <YAxis
                  stroke="var(--text-3)"
                  fontSize={11}
                  tickFormatter={(v) =>
                    v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v
                  }
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="revenus"
                  stroke="#CC2B2B"
                  fillOpacity={1}
                  fill="url(#colorRevenue)"
                  name="Revenus"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Ventes mensuelles (Bar Chart) */}
        <div
          style={{
            padding: 20,
            background: "var(--surface)",
            borderRadius: "var(--radius-md)",
            border: "1px solid var(--border)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 16,
            }}
          >
            <div>
              <h3
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: "var(--text-1)",
                  margin: 0,
                }}
              >
                Ventes mensuelles
              </h3>
              <p
                style={{
                  fontSize: 11,
                  color: "var(--text-3)",
                  margin: "4px 0 0",
                }}
              >
                Nombre de ventes par mois
              </p>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 4,
                fontSize: 11,
                color: "var(--text-2)",
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "#3498DB",
                }}
              />
              Ventes
            </div>
          </div>
          <div style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="var(--border)"
                />
                <XAxis
                  dataKey="month"
                  stroke="var(--text-3)"
                  fontSize={11}
                />
                <YAxis stroke="var(--text-3)" fontSize={11} />
                <Tooltip content={<CustomTooltip />} />
                <Bar
                  dataKey="ventes"
                  fill="#3498DB"
                  radius={[4, 4, 0, 0]}
                  name="Ventes"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: Distribution des activités (Pie Chart) */}
        <div
          style={{
            padding: 20,
            background: "var(--surface)",
            borderRadius: "var(--radius-md)",
            border: "1px solid var(--border)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 16,
            }}
          >
            <div>
              <h3
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: "var(--text-1)",
                  margin: 0,
                }}
              >
                Distribution des activités
              </h3>
              <p
                style={{
                  fontSize: 11,
                  color: "var(--text-3)",
                  margin: "4px 0 0",
                }}
              >
                Répartition par type d'activité
              </p>
            </div>
          </div>
          <div style={{ height: 300, display: "flex", alignItems: "center" }}>
            <ResponsiveContainer width="100%" height="100%">
              <RePieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={true}
                  label={({ name, percent }) =>
                    `${name}: ${(percent * 100).toFixed(0)}%`
                  }
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </RePieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 4: Performance par région (Horizontal Bar Chart) */}
        <div
          style={{
            padding: 20,
            background: "var(--surface)",
            borderRadius: "var(--radius-md)",
            border: "1px solid var(--border)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 16,
            }}
          >
            <div>
              <h3
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: "var(--text-1)",
                  margin: 0,
                }}
              >
                Performance par région
              </h3>
              <p
                style={{
                  fontSize: 11,
                  color: "var(--text-3)",
                  margin: "4px 0 0",
                }}
              >
                Nombre de ventes par région
              </p>
            </div>
          </div>
          <div style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={regionData}
                layout="vertical"
                margin={{ left: 20 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="var(--border)"
                />
                <XAxis
                  type="number"
                  stroke="var(--text-3)"
                  fontSize={11}
                />
                <YAxis
                  dataKey="name"
                  type="category"
                  stroke="var(--text-3)"
                  fontSize={11}
                  width={100}
                />
                <Tooltip />
                <Bar
                  dataKey="value"
                  fill="#2ECC71"
                  radius={[0, 4, 4, 0]}
                  name="Ventes"
                >
                  {regionData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 5: Évolution combinée CA vs Ventes (Composed Chart) */}
        <div
          style={{
            padding: 20,
            background: "var(--surface)",
            borderRadius: "var(--radius-md)",
            border: "1px solid var(--border)",
            gridColumn: "span 2",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 16,
            }}
          >
            <div>
              <h3
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: "var(--text-1)",
                  margin: 0,
                }}
              >
                Évolution combinée - CA vs Ventes
              </h3>
              <p
                style={{
                  fontSize: 11,
                  color: "var(--text-3)",
                  margin: "4px 0 0",
                }}
              >
                Comparaison mensuelle du chiffre d'affaires et des ventes
              </p>
            </div>
            <div
              style={{
                display: "flex",
                gap: 16,
                fontSize: 11,
                color: "var(--text-2)",
              }}
            >
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                }}
              >
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: "#CC2B2B",
                  }}
                />
                CA
              </span>
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                }}
              >
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: "#3498DB",
                  }}
                />
                Ventes
              </span>
            </div>
          </div>
          <div style={{ height: 280 }}>
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={chartData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="var(--border)"
                />
                <XAxis
                  dataKey="month"
                  stroke="var(--text-3)"
                  fontSize={11}
                />
                <YAxis
                  yAxisId="left"
                  stroke="var(--text-3)"
                  fontSize={11}
                  tickFormatter={(v) =>
                    v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v
                  }
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  stroke="var(--text-3)"
                  fontSize={11}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Area
                  yAxisId="left"
                  type="monotone"
                  dataKey="revenus"
                  name="CA"
                  stroke="#CC2B2B"
                  fill="#CC2B2B"
                  fillOpacity={0.1}
                />
                <Bar
                  yAxisId="right"
                  dataKey="ventes"
                  name="Ventes"
                  fill="#3498DB"
                  radius={[4, 4, 0, 0]}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 6: Top motos (Bar Chart) */}
        <div
          style={{
            padding: 20,
            background: "var(--surface)",
            borderRadius: "var(--radius-md)",
            border: "1px solid var(--border)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 16,
            }}
          >
            <div>
              <h3
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: "var(--text-1)",
                  margin: 0,
                }}
              >
                Top modèles de motos
              </h3>
              <p
                style={{
                  fontSize: 11,
                  color: "var(--text-3)",
                  margin: "4px 0 0",
                }}
              >
                Les motos les plus vendues
              </p>
            </div>
          </div>
          <div style={{ height: 280 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={
                  stats?.topMotos?.length
                    ? stats.topMotos.map((moto) => ({
                        name: moto.modele || "Modèle",
                        value: moto.quantiteVendue || 0,
                        ca: moto.ca || 0,
                      }))
                    : [
                        { name: "Yamaha MT-07", value: 45, ca: 450000 },
                        { name: "Honda CB650R", value: 38, ca: 380000 },
                        { name: "Kawasaki Z900", value: 32, ca: 320000 },
                        { name: "Suzuki GSX-S750", value: 28, ca: 280000 },
                        { name: "Ducati Monster", value: 22, ca: 220000 },
                      ]
                }
                layout="vertical"
                margin={{ left: 20 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="var(--border)"
                />
                <XAxis
                  type="number"
                  stroke="var(--text-3)"
                  fontSize={11}
                />
                <YAxis
                  dataKey="name"
                  type="category"
                  stroke="var(--text-3)"
                  fontSize={11}
                  width={100}
                />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div
                          style={{
                            background: "var(--surface)",
                            padding: "8px 12px",
                            borderRadius: "var(--radius-md)",
                            border: "1px solid var(--border)",
                          }}
                        >
                          <p
                            style={{
                              fontWeight: 600,
                              color: "var(--text-1)",
                              margin: 0,
                            }}
                          >
                            {data.name}
                          </p>
                          <p
                            style={{
                              fontSize: 12,
                              color: "var(--text-2)",
                              margin: "2px 0",
                            }}
                          >
                            Ventes: {data.value}
                          </p>
                          <p
                            style={{
                              fontSize: 12,
                              color: "var(--text-2)",
                              margin: "2px 0",
                            }}
                          >
                            CA:{" "}
                            {new Intl.NumberFormat("fr-FR").format(data.ca)} €
                          </p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar
                  dataKey="value"
                  fill="#8B5CF6"
                  radius={[0, 4, 4, 0]}
                  name="Ventes"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 7: Clients et contrats (Line Chart) */}
        <div
          style={{
            padding: 20,
            background: "var(--surface)",
            borderRadius: "var(--radius-md)",
            border: "1px solid var(--border)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 16,
            }}
          >
            <div>
              <h3
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: "var(--text-1)",
                  margin: 0,
                }}
              >
                Clients & contrats
              </h3>
              <p
                style={{
                  fontSize: 11,
                  color: "var(--text-3)",
                  margin: "4px 0 0",
                }}
              >
                Évolution du nombre de clients et contrats actifs
              </p>
            </div>
            <div
              style={{
                display: "flex",
                gap: 16,
                fontSize: 11,
                color: "var(--text-2)",
              }}
            >
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                }}
              >
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: "#E67E22",
                  }}
                />
                Clients
              </span>
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                }}
              >
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: "#9B59B6",
                  }}
                />
                Contrats
              </span>
            </div>
          </div>
          <div style={{ height: 280 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="var(--border)"
                />
                <XAxis
                  dataKey="month"
                  stroke="var(--text-3)"
                  fontSize={11}
                />
                <YAxis stroke="var(--text-3)" fontSize={11} />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone"
                  dataKey="clients"
                  stroke="#E67E22"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                  name="Clients"
                />
                <Line
                  type="monotone"
                  dataKey="motos"
                  stroke="#9B59B6"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                  name="Contrats"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .animate-spin {
          animation: spin 1s linear infinite;
        }
        @media (max-width: 768px) {
          .statistiques-root {
            padding: 16px !important;
          }
        }
      `}</style>
    </div>
  );
};

export default StatistiquesPage;