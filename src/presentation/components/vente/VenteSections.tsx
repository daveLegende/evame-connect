// src/presentation/pages/ventes/components/VenteSection.tsx
import { ReactNode } from "react";

interface VenteSectionProps {
  icon: ReactNode;
  title: string;
  children: ReactNode;
}

export const VenteSection = ({ icon, title, children }: VenteSectionProps) => {
  return (
    <div>
      <h3 style={{ fontSize: 14, fontWeight: 600, color: "var(--text-2)", margin: "0 0 12px", display: "flex", alignItems: "center", gap: 8 }}>
        {icon} {title}
      </h3>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>{children}</div>
    </div>
  );
};