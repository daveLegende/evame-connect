// src/presentation/components/ui/LoadingPage.tsx
import { RefreshCw } from "lucide-react";

interface LoadingPageProps {
  message?: string;
}

export const LoadingPage = ({ message = "Chargement..." }: LoadingPageProps) => {
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      height: "60vh",
      gap: 16,
    }}>
      <RefreshCw size={32} className="animate-spin" style={{ color: "var(--brand)" }} />
      <p style={{ color: "var(--text-2)" }}>{message}</p>
    </div>
  );
};