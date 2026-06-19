// src/presentation/pages/profile/components/ProfileHeader.tsx
import { RefreshCw, Edit } from "lucide-react";

interface ProfileHeaderProps {
  onRefresh: () => void;
  onEdit: () => void;
  isEditing: boolean;
}

export const ProfileHeader = ({ onRefresh, onEdit, isEditing }: ProfileHeaderProps) => {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 16, marginBottom: 24 }}>
      <div>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: "var(--text-1)", margin: 0 }}>Mon Profil</h1>
        <p style={{ fontSize: 13, color: "var(--text-3)", margin: "4px 0 0" }}>Gérez vos informations personnelles</p>
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={onRefresh} style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", borderRadius: "var(--radius-md)", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-2)", fontSize: 12, cursor: "pointer" }}>
          <RefreshCw size={16} /> Rafraîchir
        </button>
        {!isEditing && (
          <button onClick={onEdit} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 20px", borderRadius: "var(--radius-md)", border: "none", background: "var(--brand)", color: "white", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
            <Edit size={16} /> Modifier le profil
          </button>
        )}
      </div>
    </div>
  );
};