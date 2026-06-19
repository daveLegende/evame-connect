// src/presentation/pages/reporting/ReportingPage.tsx (version finale refactorisée)
import { useState, useEffect, useMemo } from "react";
import { FileText, RefreshCw } from "lucide-react";
import { useDashboardStore } from "@/presentation/stores/dashboardStore";
import { LoadingPage } from "@/presentation/components/ui/LoadingPage";
import { ErrorPage } from "@/presentation/components/ui/ErrorPage";
import { PageHeader } from "@/presentation/components/ui/PageHeader";
import { Users, FileCheck, Bike, DollarSign, Activity } from "lucide-react";
import { ReportFilter } from "@/presentation/components/report/ReportFilter";
import { ReportGrid } from "@/presentation/components/report/ReportGrid";
import { ReportList } from "@/presentation/components/report/ReportList";
import { ReportStats } from "@/presentation/components/report/ReportStats";
import { ReportTemplates } from "@/presentation/components/report/ReportTemplate";
import { GenerateReportModal } from "@/presentation/components/report/GenerateReportModal";
import { ReportDetailModal } from "@/presentation/components/report/ReportDetailModal";
import { calculateReportStats } from "@/core/helpers/ReportHelpers";

// Types
interface Report {
  id: string;
  title: string;
  type: "ventes" | "clients" | "leasing" | "sav" | "financier" | "performance";
  date: string;
  status: "generated" | "pending" | "error" | "draft";
  size: string;
  createdBy: string;
  description: string;
  views?: number;
  downloads?: number;
  lastAccessed?: string;
}

interface ReportTemplate {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  type: Report["type"];
  color: string;
  metrics: string[];
}

// Données fictives
const getMockReports = (): Report[] => [
  { id: "RPT-2024-001", title: "Rapport ventes trimestriel Q4 2024", type: "ventes", date: "2024-12-31", status: "generated", size: "2.4 MB", createdBy: "Jean Dupont", description: "Analyse complète des ventes du dernier trimestre", views: 45, downloads: 23, lastAccessed: "2025-01-15" },
  { id: "RPT-2024-002", title: "Analyse clients actifs - Décembre 2024", type: "clients", date: "2024-12-28", status: "generated", size: "1.8 MB", createdBy: "Marie Martin", description: "Rapport sur l'évolution du parc client", views: 32, downloads: 18, lastAccessed: "2025-01-14" },
  { id: "RPT-2024-003", title: "Bilan contrats leasing 2024", type: "leasing", date: "2024-12-20", status: "pending", size: "-", createdBy: "Pierre Durand", description: "Synthèse des contrats leasing en cours", views: 12, downloads: 5, lastAccessed: "2025-01-10" },
  { id: "RPT-2024-004", title: "Rapport interventions SAV", type: "sav", date: "2024-12-15", status: "error", size: "-", createdBy: "Sophie Bernard", description: "Analyse des interventions SAV du mois", views: 8, downloads: 2, lastAccessed: "2025-01-08" },
  { id: "RPT-2024-005", title: "Rapport financier annuel", type: "financier", date: "2024-12-10", status: "generated", size: "5.6 MB", createdBy: "Jean Dupont", description: "Rapport financier complet de l'année 2024", views: 67, downloads: 41, lastAccessed: "2025-01-16" },
  { id: "RPT-2024-006", title: "Performance commerciale H2 2024", type: "performance", date: "2024-12-05", status: "draft", size: "3.2 MB", createdBy: "Marie Martin", description: "Analyse des performances commerciales du second semestre", views: 15, downloads: 8, lastAccessed: "2025-01-12" },
];

const templates: ReportTemplate[] = [
  { id: "ventes", name: "Rapport de ventes", description: "Analyse détaillée des ventes par période", icon: <FileText size={20} />, type: "ventes", color: "#3498DB", metrics: ["CA", "Volume", "Panier moyen", "Conversion"] },
  { id: "clients", name: "Rapport clients", description: "Évolution et analyse du parc client", icon: <Users size={20} />, type: "clients", color: "#2ECC71", metrics: ["Acquisition", "Fidélisation", "Churn", "Satisfaction"] },
  { id: "leasing", name: "Rapport leasing", description: "Suivi des contrats de leasing", icon: <FileCheck size={20} />, type: "leasing", color: "#E67E22", metrics: ["Contrats", "Encaissements", "Retards", "Renouvellements"] },
  { id: "sav", name: "Rapport SAV", description: "Analyse des interventions SAV", icon: <Bike size={20} />, type: "sav", color: "#9B59B6", metrics: ["Interventions", "Délais", "Satisfaction", "Coûts"] },
  { id: "financier", name: "Rapport financier", description: "Synthèse financière complète", icon: <DollarSign size={20} />, type: "financier", color: "#E74C3C", metrics: ["Revenus", "Dépenses", "Marge", "ROI"] },
  { id: "performance", name: "Performance globale", description: "Tableau de bord performance KPI", icon: <Activity size={20} />, type: "performance", color: "#8B5CF6", metrics: ["Ventes", "Clients", "Leasing", "SAV"] },
];

export const ReportingPage = () => {
  const { stats, isLoading, isLoadingStats, isLoadingKPIs, error, lastUpdated, refreshDashboard } = useDashboardStore();

  const [reports, setReports] = useState<Report[]>(getMockReports());
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [selectedFilter, setSelectedFilter] = useState<Report["type"] | "all">("all");
  const [showGenerateModal, setShowGenerateModal] = useState(false);
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [showReportDetail, setShowReportDetail] = useState(false);
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");

  useEffect(() => { refreshDashboard(); }, []);

  const reportStats = useMemo(() => calculateReportStats(reports), [reports]);
  const filteredReports = reports.filter((report) => selectedFilter === "all" || report.type === selectedFilter);

  const handleGenerateReport = () => {
    const newReport: Report = {
      id: `RPT-2025-${String(reports.length + 1).padStart(3, '0')}`,
      title: `Rapport ${selectedTemplate ? templates.find(t => t.id === selectedTemplate)?.name : 'général'} - ${new Date().toLocaleDateString('fr-FR')}`,
      type: (selectedTemplate as Report["type"]) || "performance",
      date: new Date().toISOString().split('T')[0],
      status: "pending",
      size: "-",
      createdBy: "Utilisateur actuel",
      description: "Rapport généré automatiquement",
      views: 0,
      downloads: 0,
    };
    setReports([newReport, ...reports]);
    setShowGenerateModal(false);
  };

  const handleViewReport = (report: Report) => {
    setSelectedReport(report);
    setShowReportDetail(true);
  };

  if (isLoading && !stats) return <LoadingPage message="Chargement des rapports..." />;
  if (error) return <ErrorPage error={error} onRetry={refreshDashboard} />;

  return (
    <div style={{ maxWidth: 1400, margin: "0 auto", padding: "24px 28px" }}>
      <PageHeader
        title="Reporting"
        subtitle={`Gérez et consultez vos rapports d'analyse${lastUpdated ? ` · Dernière mise à jour: ${lastUpdated}` : ''}`}
        onRefresh={refreshDashboard}
        isLoading={isLoadingStats || isLoadingKPIs}
        actions={
          <button onClick={() => setShowGenerateModal(true)} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 20px", borderRadius: "var(--radius-md)", border: "none", background: "var(--brand)", color: "white", fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "all 0.2s ease" }}>
            <FileText size={18} /> Générer un rapport
          </button>
        }
      />

      <ReportStats stats={reportStats} />

      <ReportTemplates
        templates={templates}
        selectedTemplate={selectedTemplate}
        onSelect={(id) => {
          setSelectedTemplate(id);
          setSelectedFilter(templates.find(t => t.id === id)?.type || "all");
        }}
      />

      <ReportFilter
        selectedFilter={selectedFilter}
        onFilterChange={setSelectedFilter}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />

      {viewMode === "list" ? (
        <ReportList reports={filteredReports} onView={handleViewReport} />
      ) : (
        <ReportGrid reports={filteredReports} onView={handleViewReport} />
      )}

      <ReportDetailModal report={selectedReport} onClose={() => setShowReportDetail(false)} />

      <GenerateReportModal
        isOpen={showGenerateModal}
        onClose={() => setShowGenerateModal(false)}
        onGenerate={handleGenerateReport}
        selectedTemplate={selectedTemplate}
        setSelectedTemplate={setSelectedTemplate}
        templates={templates}
      />
    </div>
  );
};

export default ReportingPage;