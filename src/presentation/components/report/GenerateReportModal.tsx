// src/presentation/pages/reporting/components/GenerateReportModal.tsx
import { X, Send, FileText } from "lucide-react";

interface GenerateReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGenerate: () => void;
  selectedTemplate: string | null;
  setSelectedTemplate: (id: string | null) => void;
  templates: any[];
}

export const GenerateReportModal = ({
  isOpen,
  onClose,
  onGenerate,
  selectedTemplate,
  setSelectedTemplate,
  templates,
}: GenerateReportModalProps) => {
  if (!isOpen) return null;

  return (
    <>
      <div style={{ position: "fixed", inset: 0, zIndex: 50, background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)" }} onClick={onClose} />
      <div style={{ position: "fixed", top: "50%", left: "50%", transform: "translate(-50%, -50%)", zIndex: 51, background: "var(--surface)", borderRadius: "var(--radius-lg)", padding: 32, width: "90%", maxWidth: 500, maxHeight: "90vh", overflow: "auto", boxShadow: "0 24px 64px rgba(0,0,0,0.2)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "var(--text-1)", margin: 0, display: "flex", alignItems: "center", gap: 8 }}>
            <FileText size={24} color="var(--brand)" /> Générer un rapport
          </h2>
          <button onClick={onClose} style={{ padding: 8, border: "none", background: "none", cursor: "pointer", color: "var(--text-3)" }}><X size={24} /></button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div>
            <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: "var(--text-2)", marginBottom: 4 }}>Type de rapport</label>
            <select value={selectedTemplate || ""} onChange={(e) => setSelectedTemplate(e.target.value || null)} style={{ width: "100%", padding: "10px 12px", borderRadius: "var(--radius-sm)", border: "1px solid var(--border)", background: "var(--surface-2)", color: "var(--text-1)", fontSize: 13 }}>
              <option value="">Sélectionner un type</option>
              {templates.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </div>
          <div>
            <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: "var(--text-2)", marginBottom: 4 }}>Période</label>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              <input type="date" style={{ padding: "10px 12px", borderRadius: "var(--radius-sm)", border: "1px solid var(--border)", background: "var(--surface-2)", color: "var(--text-1)", fontSize: 13 }} />
              <input type="date" style={{ padding: "10px 12px", borderRadius: "var(--radius-sm)", border: "1px solid var(--border)", background: "var(--surface-2)", color: "var(--text-1)", fontSize: 13 }} />
            </div>
          </div>
          <div>
            <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: "var(--text-2)", marginBottom: 4 }}>Format</label>
            <div style={{ display: "flex", gap: 16 }}>
              {["PDF", "Excel", "CSV"].map((format) => (
                <label key={format} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "var(--text-2)", cursor: "pointer" }}>
                  <input type="radio" name="format" value={format} defaultChecked={format === "PDF"} /> {format}
                </label>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
            <button onClick={onClose} style={{ flex: 1, padding: "10px 16px", borderRadius: "var(--radius-md)", border: "1px solid var(--border)", background: "transparent", color: "var(--text-2)", fontSize: 13, fontWeight: 500, cursor: "pointer", transition: "all 0.2s ease" }}>Annuler</button>
            <button onClick={onGenerate} disabled={!selectedTemplate} style={{ flex: 2, padding: "10px 16px", borderRadius: "var(--radius-md)", border: "none", background: selectedTemplate ? "var(--brand)" : "var(--border)", color: selectedTemplate ? "white" : "var(--text-3)", fontSize: 13, fontWeight: 600, cursor: selectedTemplate ? "pointer" : "not-allowed", transition: "all 0.2s ease" }}>
              <Send size={16} style={{ marginRight: 8, verticalAlign: "middle" }} /> Générer
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
