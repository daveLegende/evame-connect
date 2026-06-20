// src/presentation/pages/reporting/components/ReportList.tsx
import { Report } from "@/domain/models/Report";
import { getStatusConfig, getTypeColor } from "@/core/helpers/ReportHelpers";
import { Download, Share2, MoreVertical, Eye } from "lucide-react";

interface ReportListProps {
  reports: Report[];
  onView: (report: Report) => void;
}

export const ReportList = ({ reports, onView }: ReportListProps) => {
  if (reports.length === 0) {
    return (
      <div style={{ padding: "40px 20px", textAlign: "center", color: "var(--text-3)" }}>
        <FileText size={48} style={{ margin: "0 auto 12px", opacity: 0.5 }} />
        <p style={{ fontSize: 14, fontWeight: 500, margin: 0 }}>Aucun rapport trouvé</p>
        <p style={{ fontSize: 12, margin: "4px 0 0" }}>Ajustez vos filtres ou générez un nouveau rapport</p>
      </div>
    );
  }

  return (
    <div style={{ background: "var(--surface)", borderRadius: "var(--radius-md)", border: "1px solid var(--border)", overflow: "hidden" }}>
      <div style={{ display: "grid", gridTemplateColumns: "auto 1fr auto auto auto auto auto", gap: 12, padding: "12px 20px", background: "var(--surface-2)", borderBottom: "1px solid var(--border)", fontSize: 11, fontWeight: 600, color: "var(--text-3)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
        <span>#</span><span>Titre</span><span>Type</span><span>Date</span><span>Statut</span><span>Taille</span><span style={{ textAlign: "right" }}>Actions</span>
      </div>
      {reports.map((report) => {
        const statusConfig = getStatusConfig(report.status);
        return (
          <div key={report.id} style={{ display: "grid", gridTemplateColumns: "auto 1fr auto auto auto auto auto", gap: 12, padding: "14px 20px", borderBottom: "1px solid var(--border)", alignItems: "center", transition: "background 0.2s ease", cursor: "pointer" }}
            onMouseEnter={(e) => e.currentTarget.style.background = "var(--surface-2)"}
            onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
            onClick={() => onView(report)}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: getTypeColor(report.type), display: "inline-block", marginTop: 4 }} />
            <div>
              <p style={{ fontSize: 13, fontWeight: 600, color: "var(--text-1)", margin: 0 }}>{report.title}</p>
              <p style={{ fontSize: 11, color: "var(--text-3)", margin: "2px 0 0" }}>{report.description}</p>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--text-2)" }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: getTypeColor(report.type), display: "inline-block" }} />
              <span style={{ textTransform: "capitalize" }}>{report.type}</span>
            </div>
            <span style={{ fontSize: 12, color: "var(--text-2)" }}>{new Date(report.date).toLocaleDateString("fr-FR")}</span>
            <div style={{ display: "flex", alignItems: "center", gap: 6, color: statusConfig.color, background: statusConfig.bg, padding: "2px 10px", borderRadius: 12 }}>
              {statusConfig.icon}<span style={{ fontSize: 11, fontWeight: 500 }}>{statusConfig.label}</span>
            </div>
            <span style={{ fontSize: 12, color: "var(--text-3)" }}>{report.size}</span>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 4 }} onClick={(e) => e.stopPropagation()}>
              {report.status === "generated" && (
                <>
                  <button style={{ padding: 6, border: "none", background: "none", cursor: "pointer", color: "var(--text-3)", borderRadius: "var(--radius-sm)", transition: "all 0.2s ease" }} title="Télécharger"><Download size={16} /></button>
                  <button style={{ padding: 6, border: "none", background: "none", cursor: "pointer", color: "var(--text-3)", borderRadius: "var(--radius-sm)", transition: "all 0.2s ease" }} title="Partager"><Share2 size={16} /></button>
                </>
              )}
              <button style={{ padding: 6, border: "none", background: "none", cursor: "pointer", color: "var(--text-3)", borderRadius: "var(--radius-sm)", transition: "all 0.2s ease" }}><MoreVertical size={16} /></button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

// Import manquant
import { FileText } from "lucide-react";