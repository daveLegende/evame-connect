// src/presentation/pages/ventes/components/VenteError.tsx
import { AlertCircle } from "lucide-react";

interface VenteErrorProps {
  message: string;
}

export const VenteError = ({ message }: VenteErrorProps) => {
  if (!message) return null;
  return (
    <div style={{ padding: "12px 16px", borderRadius: 8, background: "var(--danger-light)", color: "var(--danger)", display: "flex", alignItems: "center", gap: 8, fontSize: 13 }}>
      <AlertCircle size={18} />
      {message}
    </div>
  );
};