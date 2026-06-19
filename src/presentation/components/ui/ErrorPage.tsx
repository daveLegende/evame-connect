// src/presentation/components/ui/ErrorPage.tsx
import { RefreshCw, AlertCircle } from "lucide-react";

interface ErrorPageProps {
  error: string;
  onRetry?: () => void;
  icon?: string;
}

export const ErrorPage = ({ error, onRetry, icon = "😕" }: ErrorPageProps) => {
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      height: "60vh",
      gap: 16,
      padding: 24,
      textAlign: "center",
    }}>
      <div style={{ fontSize: 48, marginBottom: 8 }}>{icon}</div>
      <h2 style={{ color: "var(--text-1)" }}>Erreur de chargement</h2>
      <p style={{ color: "var(--text-2)", maxWidth: 400 }}>{error}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          style={{
            background: "var(--brand)",
            color: "white",
            border: "none",
            borderRadius: 8,
            padding: "10px 24px",
            fontWeight: 600,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <RefreshCw size={16} />
          Réessayer
        </button>
      )}
    </div>
  );
};