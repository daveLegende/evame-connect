// src/presentation/components/vente/VenteFormActions.tsx
import { Save, X, RefreshCw } from "lucide-react";

interface VenteFormActionsProps {
  onCancel: () => void;
  onSubmit: (e: React.FormEvent) => void; // ← Correction 3 : ajout du paramètre
  isLoading?: boolean;
}

export const VenteFormActions = ({ onCancel, onSubmit, isLoading = false }: VenteFormActionsProps) => {
  return (
    <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, paddingTop: 16, borderTop: "1px solid var(--border)" }}>
      <button
        type="button"
        onClick={onCancel}
        style={{ padding: "10px 24px", borderRadius: 8, border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-2)", cursor: "pointer", fontSize: 13, fontWeight: 500, transition: "all 0.2s" }}
      >
        <X size={16} style={{ marginRight: 6 }} /> Annuler
      </button>
      <button
        type="submit"
        disabled={isLoading}
        style={{
          padding: "10px 32px",
          borderRadius: 8,
          border: "none",
          background: "var(--brand)",
          color: "white",
          cursor: isLoading ? "not-allowed" : "pointer",
          fontSize: 13,
          fontWeight: 600,
          display: "flex",
          alignItems: "center",
          gap: 8,
          transition: "all 0.2s",
          opacity: isLoading ? 0.7 : 1,
        }}
        onClick={onSubmit}
      >
        {isLoading ? <RefreshCw size={16} className="animate-spin" /> : <Save size={16} />}
        {isLoading ? "Création..." : "Créer la vente"}
      </button>
    </div>
  );
};