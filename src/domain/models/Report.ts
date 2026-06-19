// src/domain/models/Report.ts

export type ReportType = "ventes" | "clients" | "leasing" | "sav" | "financier" | "performance";
export type ReportStatus = "generated" | "pending" | "error" | "draft";
export type ReportFormat = "PDF" | "Excel" | "CSV";

export interface Report {
  id: string;
  title: string;
  type: ReportType;
  date: string;
  status: ReportStatus;
  size: string;
  createdBy: string;
  description: string;
  views?: number;
  downloads?: number;
  lastAccessed?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ReportTemplate {
  id: string;
  name: string;
  description: string;
  type: ReportType;
  color: string;
  metrics: string[];
}

export interface ReportFilter {
  type?: ReportType | "all";
  status?: ReportStatus | "all";
  dateFrom?: string;
  dateTo?: string;
  searchQuery?: string;
}

export interface GenerateReportRequest {
  type: ReportType;
  dateFrom: string;
  dateTo: string;
  format: ReportFormat;
  title?: string;
  description?: string;
}

export interface ReportStats {
  total: number;
  generated: number;
  pending: number;
  error: number;
  draft: number;
  views: number;
  downloads: number;
}