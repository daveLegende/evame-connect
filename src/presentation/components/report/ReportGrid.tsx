// src/presentation/pages/reporting/components/ReportGrid.tsx
import { Report } from "@/domain/models/Report";
import { getStatusConfig, getTypeColor, getTypeIcon } from "@/core/helpers/ReportHelpers";
import { Eye, Download } from "lucide-react";

interface ReportGridProps {
  reports: Report[];
  onView: (report: Report) => void;
}

export const ReportGrid = ({ reports, onView }: ReportGridProps) => {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
      {reports.map((report) => {
        const statusConfig = getStatusConfig(report.status);
        return (
          <div key={report.id} style={{ padding: "20px", background: "var(--surface)", borderRadius: "var(--radius-md)", border: "1px solid var(--border)", cursor: "pointer", transition: "all 0.2s ease" }} onClick={() => onView(report)}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ padding: 8, borderRadius: "var(--radius-sm)", background: `${getTypeColor(report.type)}15`, color: getTypeColor(report.type) }}>
                  {getTypeIcon(report.type)}
                </div>
                <span style={{ fontSize: 11, fontWeight: 600, color: "var(--text-3)", textTransform: "uppercase" }}>{report.id}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 4, color: statusConfig.color, background: statusConfig.bg, padding: "2px 10px", borderRadius: 12 }}>
                {statusConfig.icon}<span style={{ fontSize: 10, fontWeight: 500 }}>{statusConfig.label}</span>
              </div>
            </div>
            <h4 style={{ fontSize: 14, fontWeight: 600, color: "var(--text-1)", margin: "0 0 4px" }}>{report.title}</h4>
            <p style={{ fontSize: 12, color: "var(--text-3)", margin: "0 0 12px" }}>{report.description}</p>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 11, color: "var(--text-3)", borderTop: "1px solid var(--border)", paddingTop: 12 }}>
              <span>{new Date(report.date).toLocaleDateString("fr-FR")}</span>
              <div style={{ display: "flex", gap: 12 }}>
                {report.views !== undefined && <span style={{ display: "flex", alignItems: "center", gap: 4 }}><Eye size={12} /> {report.views}</span>}
                {report.downloads !== undefined && <span style={{ display: "flex", alignItems: "center", gap: 4 }}><Download size={12} /> {report.downloads}</span>}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};