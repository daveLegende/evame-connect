// src/presentation/pages/ventes/components/VentePageHeader.tsx
import { ArrowLeft, User, Bike } from "lucide-react";

interface VentePageHeaderProps {
  onBack: () => void;
  title: string;
  subtitle: string;
}

export const VentePageHeader = ({ onBack, title, subtitle }: VentePageHeaderProps) => {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <button
          onClick={onBack}
          style={{ padding: 8, borderRadius: 8, border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-2)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" }}
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: "var(--text-1)", margin: 0 }}>{title}</h1>
          <p style={{ fontSize: 13, color: "var(--text-3)", margin: "4px 0 0" }}>{subtitle}</p>
        </div>
      </div>
    </div>
  );
};