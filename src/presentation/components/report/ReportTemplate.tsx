// src/presentation/pages/reporting/components/ReportTemplates.tsx
import { ReactNode } from "react";

interface Template {
  id: string;
  name: string;
  description: string;
  icon: ReactNode;
  color: string;
  metrics: string[];
}

interface ReportTemplatesProps {
  templates: Template[];
  selectedTemplate: string | null;
  onSelect: (id: string) => void;
}

export const ReportTemplates = ({ templates, selectedTemplate, onSelect }: ReportTemplatesProps) => {
  return (
    <div style={{ marginBottom: 24 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <h3 style={{ fontSize: 14, fontWeight: 600, color: "var(--text-2)", margin: 0 }}>Modèles de rapports</h3>
        <button style={{ fontSize: 12, color: "var(--brand)", background: "none", border: "none", cursor: "pointer" }}>Voir tous</button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12 }}>
        {templates.map((template) => (
          <button
            key={template.id}
            onClick={() => onSelect(template.id)}
            style={{
              padding: "16px",
              background: selectedTemplate === template.id ? "var(--brand-light)" : "var(--surface)",
              borderRadius: "var(--radius-md)",
              border: `2px solid ${selectedTemplate === template.id ? template.color : "var(--border)"}`,
              cursor: "pointer",
              transition: "all 0.2s ease",
              textAlign: "left",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
              <div style={{ padding: 8, borderRadius: "var(--radius-sm)", background: `${template.color}15`, color: template.color }}>
                {template.icon}
              </div>
              <span style={{ fontSize: 13, fontWeight: 600, color: "var(--text-1)" }}>{template.name}</span>
            </div>
            <p style={{ fontSize: 11, color: "var(--text-3)", margin: "0 0 8px" }}>{template.description}</p>
            <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
              {template.metrics.map((metric) => (
                <span key={metric} style={{ fontSize: 9, padding: "2px 6px", borderRadius: 10, background: "var(--surface-2)", color: "var(--text-3)" }}>{metric}</span>
              ))}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};