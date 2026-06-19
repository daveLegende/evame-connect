// src/presentation/pages/reporting/components/ReportFilter.tsx
import { Filter, FileText, BarChart3 } from "lucide-react";
import { Report } from "@/domain/models/Report";

interface ReportFilterProps {
  selectedFilter: Report["type"] | "all";
  onFilterChange: (filter: Report["type"] | "all") => void;
  viewMode: "list" | "grid";
  onViewModeChange: (mode: "list" | "grid") => void;
}

export const ReportFilter = ({ selectedFilter, onFilterChange, viewMode, onViewModeChange }: ReportFilterProps) => {
  const filters = ["all", "ventes", "clients", "leasing", "sav", "financier", "performance"];

  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--text-3)", fontSize: 12 }}>
          <Filter size={16} /> Filtrer par :
        </div>
        {filters.map((filter) => (
          <button key={filter} onClick={() => onFilterChange(filter as any)} style={{
            padding: "4px 14px",
            borderRadius: "20px",
            border: `1px solid ${selectedFilter === filter ? "var(--brand)" : "var(--border)"}`,
            background: selectedFilter === filter ? "var(--brand-light)" : "transparent",
            color: selectedFilter === filter ? "var(--brand)" : "var(--text-2)",
            fontSize: 11,
            fontWeight: selectedFilter === filter ? 600 : 500,
            cursor: "pointer",
            transition: "all 0.2s ease",
            textTransform: "capitalize",
          }}>
            {filter === "all" ? "Tous" : filter}
          </button>
        ))}
      </div>
      <div style={{ display: "flex", gap: 4 }}>
        <button onClick={() => onViewModeChange("list")} style={{ padding: "6px 10px", borderRadius: "var(--radius-sm)", border: `1px solid ${viewMode === "list" ? "var(--brand)" : "var(--border)"}`, background: viewMode === "list" ? "var(--brand-light)" : "transparent", color: viewMode === "list" ? "var(--brand)" : "var(--text-3)", cursor: "pointer" }}>
          <FileText size={16} />
        </button>
        <button onClick={() => onViewModeChange("grid")} style={{ padding: "6px 10px", borderRadius: "var(--radius-sm)", border: `1px solid ${viewMode === "grid" ? "var(--brand)" : "var(--border)"}`, background: viewMode === "grid" ? "var(--brand-light)" : "transparent", color: viewMode === "grid" ? "var(--brand)" : "var(--text-3)", cursor: "pointer" }}>
          <BarChart3 size={16} />
        </button>
      </div>
    </div>
  );
};