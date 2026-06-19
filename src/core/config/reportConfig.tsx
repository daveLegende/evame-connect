// src/presentation/pages/reporting/config/reportConfig.ts
import { ReportStatus, ReportType } from "@/domain/models/Report";
import { Check, Clock, AlertCircle, FileText } from "lucide-react";

export const STATUS_CONFIG: Record<ReportStatus, { label: string; color: string; icon: React.ReactNode; bg: string }> = {
  generated: { label: "Généré", color: "#2ECC71", icon: <Check size={14} />, bg: "#2ECC7115" },
  pending: { label: "En attente", color: "#F39C12", icon: <Clock size={14} />, bg: "#F39C1215" },
  error: { label: "Erreur", color: "#E74C3C", icon: <AlertCircle size={14} />, bg: "#E74C3C15" },
  draft: { label: "Brouillon", color: "#95A5A6", icon: <FileText size={14} />, bg: "#95A5A615" },
};

export const TYPE_COLORS: Record<ReportType, string> = {
  ventes: "#3498DB",
  clients: "#2ECC71",
  leasing: "#E67E22",
  sav: "#9B59B6",
  financier: "#E74C3C",
  performance: "#8B5CF6",
};

export const TYPE_LABELS: Record<ReportType, string> = {
  ventes: "Ventes",
  clients: "Clients",
  leasing: "Leasing",
  sav: "SAV",
  financier: "Financier",
  performance: "Performance",
};