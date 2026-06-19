// src/presentation/pages/dashboard/DashboardPage.tsx (version finale)
import { useEffect, useMemo } from "react";
import { TrendingUp, Bike, FileSignature, AlertTriangle, RefreshCw, Users, Store } from "lucide-react";
import { useDashboardStore } from "@/presentation/stores/dashboardStore";
import { LoadingPage } from "@/presentation/components/ui/LoadingPage";
import { ErrorPage } from "@/presentation/components/ui/ErrorPage";
import { KpiCard } from "@/presentation/components/dashboard/KpiCard";
import { SectionTitle } from "@/presentation/components/dashboard/SectionTitle";
import { RevenueChart } from "@/presentation/components/dashboard/RevenueChart";
import { TopItems } from "@/presentation/components/dashboard/TopItem";
import { DelayedClientsTable } from "@/presentation/components/dashboard/DelayedClientsTable";
import { prepareDashboardData, getStockStatus, fmtCA, fmt, retardColor, retardBg } from "@/core/helpers/DashboardHelpers";

export function DashboardPage() {
  const { stats, isLoading, isLoadingStats, isLoadingKPIs, error, lastUpdated, refreshDashboard } = useDashboardStore();

  useEffect(() => { refreshDashboard(); }, []);

  const data = useMemo(() => prepareDashboardData(stats), [stats]);
  const stockInfo = useMemo(() => getStockStatus(data?.alertesStockFaible || []), [data]);

  if (isLoading && !stats) return <LoadingPage message="Chargement du tableau de bord..." />;
  if (error) return <ErrorPage error={error} onRetry={refreshDashboard} />;
  if (!data || !stats) return <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "60vh", color: "var(--text-2)" }}>Aucune donnée disponible</div>;

  const totalRetard = data.clientsEnRetard.reduce((s: number, c: any) => s + c.montantDu, 0);
  const retardGrave = data.clientsEnRetard.filter((c: any) => c.joursRetard >= 30).length;

  return (
    <div style={{ padding: "24px 28px", maxWidth: 1280, margin: "0 auto", display: "flex", flexDirection: "column", gap: 32 }}>
      {/* En-tête */}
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
          <h1 style={{ fontSize: 22, fontWeight: 700, color: "var(--text-1)", margin: 0 }}>Vue d'ensemble</h1>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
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
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            background: "var(--success-light)",
            color: "var(--success)",
            borderRadius: 20,
            padding: "5px 12px",
            fontSize: 12,
            fontWeight: 600,
          }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--success)" }} />
            Données en direct
          </div>
        </div>
      </div>

      {/* SECTION 1 : Activité commerciale */}
      <section>
        <SectionTitle><TrendingUp size={15} color="var(--brand)" /> Activité commerciale</SectionTitle>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 20 }}>
          <KpiCard label="Chiffre d'affaires" value={`${fmtCA(data.chiffreAffairesMois)} FCFA`} sub="Ce mois" trend={data.evolutionCA} icon={<TrendingUp size={18} />} accent="#4F6CF7" />
          <KpiCard label="Motos vendues" value={data.nombreVentesMois} sub="Ce mois" trend={data.evolutionVentes} icon={<Bike size={18} />} accent="#10B981" />
          <KpiCard label="Panier moyen" value={`${fmtCA(data.panierMoyen)} FCFA`} sub="par vente" icon={<FileSignature size={18} />} accent="#8B5CF6" />
        </div>

        <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-xl, 16px)", padding: "20px 24px" }}>
          <p style={{ fontSize: 13, fontWeight: 600, color: "var(--text-2)", margin: "0 0 16px" }}>Évolution mensuelle — CA & ventes</p>
          <RevenueChart data={data.ventesParMois} />
        </div>
      </section>

      {/* SECTION 2 : Top Motos */}
      <section>
        <SectionTitle><Store size={15} color="var(--brand)" /> Top 5 motos les plus vendues</SectionTitle>
        <TopItems items={data.topMotos} type="motos" labelKey="modele" fmtCA={fmtCA} />
      </section>

      {/* SECTION 3 : Stock + Leasing */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24, alignItems: "start" }}>
        {/* Stock */}
        <section>
          <SectionTitle><Bike size={15} color="var(--brand)" /> Stock motos</SectionTitle>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
            <KpiCard label="Disponibles" value={data.motosDisponibles} sub={`${data.motosEnStock} unités en stock`} status={stockInfo.status} icon={<Bike size={18} />} accent="#10B981" />
            <KpiCard label="Alertes stock" value={stockInfo.stockCritique} sub="modèles critiques" status={stockInfo.stockCritique > 0 ? "danger" : "ok"} icon={<AlertTriangle size={18} />} accent="#EF4444" />
          </div>

          {data.alertesStockFaible.length > 0 && (
            <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-xl, 16px)", padding: "16px 20px" }}>
              <p style={{ fontSize: 13, fontWeight: 600, color: "var(--text-2)", margin: "0 0 12px" }}>⚠️ Alertes stock faible</p>
              {data.alertesStockFaible.map((alerte: any) => (
                <div key={alerte.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid var(--border)" }}>
                  <span style={{ fontSize: 12, color: "var(--text-1)" }}>{alerte.modele}</span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: alerte.stock === 0 ? "var(--danger)" : "var(--warning)" }}>
                    {alerte.stock === 0 ? "Rupture" : `${alerte.stock} unités`}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Leasing */}
        <section>
          <SectionTitle><FileSignature size={15} color="var(--brand)" /> Leasing</SectionTitle>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
            <KpiCard label="Contrats actifs" value={data.contratsActifs} sub={`${data.contratsTotal} au total`} icon={<FileSignature size={18} />} accent="#8B5CF6" />
            <KpiCard label="Encaissements" value={`${fmtCA(data.encaissements)} FCFA`} sub="Total encaissé" icon={<TrendingUp size={18} />} accent="#10B981" />
          </div>

          <DelayedClientsTable
            clients={data.clientsEnRetard}
            totalRetard={totalRetard}
            retardGrave={retardGrave}
            fmt={fmt}
            retardColor={retardColor}
            retardBg={retardBg}
          />
        </section>
      </div>

      {/* SECTION 4 : Top Commerciaux */}
      <section>
        <SectionTitle><Users size={15} color="var(--brand)" /> Top 5 commerciaux</SectionTitle>
        <TopItems items={data.topCommerciaux} type="commerciaux" labelKey="nom" fmtCA={fmtCA} />
      </section>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .animate-spin { animation: spin 1s linear infinite; }
        @media (max-width: 640px) { .dashboard-root { padding: 16px !important; } }
      `}</style>
    </div>
  );
}

export default DashboardPage;