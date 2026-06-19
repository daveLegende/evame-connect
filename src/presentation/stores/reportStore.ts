import { Report, ReportFilter, ReportStats, GenerateReportRequest } from '@/domain/models/Report';

interface ReportState {
  reports: Report[];
  filteredReports: Report[];
  selectedReport: Report | null;
  isLoading: boolean;
  error: string | null;
  filters: ReportFilter;
  
  // Actions
  fetchReports: () => Promise<void>;
  fetchReportById: (id: string) => Promise<void>;
  generateReport: (request: GenerateReportRequest) => Promise<Report>;
  deleteReport: (id: string) => Promise<void>;
  downloadReport: (id: string) => Promise<void>;
  setFilters: (filters: ReportFilter) => void;
  clearFilters: () => void;
  clearError: () => void;
}
