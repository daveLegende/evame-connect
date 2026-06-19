// src/presentation/pages/profile/components/SecurityCard.tsx
import { Shield } from "lucide-react";

interface SecurityCardProps {
  roleColor: string;
}

export const SecurityCard = ({ roleColor }: SecurityCardProps) => {
  return (
    <div style={{ padding: 24, background: "var(--surface)", borderRadius: "var(--radius-md)", border: "1px solid var(--border)" }}>
      <h3 style={{ fontSize: 14, fontWeight: 600, color: "var(--text-1)", margin: "0 0 16px", display: "flex", alignItems: "center", gap: 8 }}>
        <Shield size={18} style={{ color: roleColor }} /> Sécurité
      </h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid var(--border)" }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-1)" }}>Mot de passe</div>
            <div style={{ fontSize: 11, color: "var(--text-3)" }}>Dernière modification il y a 3 mois</div>
          </div>
          <button style={{ padding: "4px 16px", borderRadius: "var(--radius-sm)", border: "1px solid var(--border)", background: "var(--surface)", fontSize: 12, cursor: "pointer", color: "var(--text-2)", transition: "all 0.2s ease" }}
            onMouseEnter={(e) => e.currentTarget.style.background = "var(--surface-2)"}
            onMouseLeave={(e) => e.currentTarget.style.background = "var(--surface)"}>
            Modifier
          </button>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid var(--border)" }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-1)" }}>Authentification à deux facteurs</div>
            <div style={{ fontSize: 11, color: "var(--text-3)" }}>Sécurisez votre compte</div>
          </div>
          <label style={{ position: "relative", display: "inline-block", width: 48, height: 26, cursor: "pointer" }}>
            <input type="checkbox" style={{ opacity: 0, width: 0, height: 0 }} />
            <span style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: "var(--border)", borderRadius: 26, transition: "0.3s" }} />
          </label>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 0" }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-1)" }}>Sessions actives</div>
            <div style={{ fontSize: 11, color: "var(--text-3)" }}>1 session en cours</div>
          </div>
          <button style={{ padding: "4px 16px", borderRadius: "var(--radius-sm)", border: "1px solid #E74C3C", background: "transparent", fontSize: 12, cursor: "pointer", color: "#E74C3C", transition: "all 0.2s ease" }}
            onMouseEnter={(e) => e.currentTarget.style.background = "#E74C3C15"}
            onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}>
            Déconnecter tout
          </button>
        </div>
      </div>
    </div>
  );
};