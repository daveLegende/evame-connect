// src/presentation/pages/reporting/components/ReportDetailModal.tsx
import { Report } from "@/domain/models/Report";
import { getStatusConfig, getTypeColor } from "@/core/helpers/ReportHelpers";
import { Download, Mail, Printer, X } from "lucide-react";

interface ReportDetailModalProps {
  report: Report | null;
  onClose: () => void;
}

export const ReportDetailModal = ({ report, onClose }: ReportDetailModalProps) => {
  if (!report) return null;

  return (
    <>
      <div style={{ position: "fixed", inset: 0, zIndex: 50, background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)" }} onClick={onClose} />
      <div style={{ position: "fixed", top: "50%", left: "50%", transform: "translate(-50%, -50%)", zIndex: 51, background: "var(--surface)", borderRadius: "var(--radius-lg)", padding: 32, width: "90%", maxWidth: 600, maxHeight: "90vh", overflow: "auto", boxShadow: "0 24px 64px rgba(0,0,0,0.2)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
              <span style={{ fontSize: 12, fontWeight: 500, color: "var(--text-3)" }}>{report.id}</span>
              <span style={{ fontSize: 11, color: getTypeColor(report.type), background: `${getTypeColor(report.type)}15`, padding: "2px 10px", borderRadius: 12 }}>{report.type}</span>
            </div>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: "var(--text-1)", margin: 0 }}>{report.title}</h2>
          </div>
          <button onClick={onClose} style={{ padding: 8, border: "none", background: "none", cursor: "pointer", color: "var(--text-3)" }}><X size={24} /></button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <p style={{ fontSize: 14, color: "var(--text-2)", margin: 0 }}>{report.description}</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, padding: "16px", background: "var(--surface-2)", borderRadius: "var(--radius-md)" }}>
            <div><p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Créé par</p><p style={{ fontSize: 13, fontWeight: 500, color: "var(--text-1)", margin: 0 }}>{report.createdBy}</p></div>
            <div><p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Date de création</p><p style={{ fontSize: 13, fontWeight: 500, color: "var(--text-1)", margin: 0 }}>{new Date(report.date).toLocaleDateString("fr-FR")}</p></div>
            <div><p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Statut</p><p style={{ fontSize: 13, fontWeight: 500, margin: 0 }}><span style={{ color: getStatusConfig(report.status).color }}>{getStatusConfig(report.status).label}</span></p></div>
            <div><p style={{ fontSize: 11, color: "var(--text-3)", margin: 0 }}>Taille</p><p style={{ fontSize: 13, fontWeight: 500, color: "var(--text-1)", margin: 0 }}>{report.size}</p></div>
          </div>
          {report.status === "generated" && (
            <div style={{ display: "flex", gap: 8 }}>
              <button style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "10px 16px", borderRadius: "var(--radius-md)", border: "none", background: "var(--brand)", color: "white", fontSize: 13, fontWeight: 600, cursor: "pointer" }}><Download size={16} /> Télécharger</button>
              <button style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "10px 16px", borderRadius: "var(--radius-md)", border: "1px solid var(--border)", background: "transparent", color: "var(--text-2)", fontSize: 13, fontWeight: 500, cursor: "pointer" }}><Mail size={16} /> Envoyer</button>
              <button style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "10px 16px", borderRadius: "var(--radius-md)", border: "1px solid var(--border)", background: "transparent", color: "var(--text-2)", fontSize: 13, fontWeight: 500, cursor: "pointer" }}><Printer size={16} /> Imprimer</button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};