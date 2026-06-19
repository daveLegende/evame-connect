// src/presentation/pages/profile/components/ProfileForm.tsx
import { User, Mail, Phone, MapPin, Shield, Save, X } from "lucide-react";

interface ProfileFormProps {
  profileData: { nom: string; prenom: string; email: string; telephone: string; adresse: string; };
  setProfileData: (data: any) => void;
  isEditing: boolean;
  isLoading: boolean;
  roleLabel: string;
  roleColor: string;
  onSave: () => void;
  onCancel: () => void;
}

export const ProfileForm = ({
  profileData,
  setProfileData,
  isEditing,
  isLoading,
  roleLabel,
  roleColor,
  onSave,
  onCancel,
}: ProfileFormProps) => {
  return (
    <div style={{ padding: 24, background: "var(--surface)", borderRadius: "var(--radius-md)", border: "1px solid var(--border)" }}>
      <h3 style={{ fontSize: 14, fontWeight: 600, color: "var(--text-1)", margin: "0 0 16px", display: "flex", alignItems: "center", gap: 8 }}>
        <User size={18} style={{ color: roleColor }} /> Informations personnelles
      </h3>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div>
          <label style={{ display: "block", fontSize: 12, fontWeight: 500, color: "var(--text-3)", marginBottom: 4 }}>Nom complet</label>
          {isEditing ? (
            <input
              value={`${profileData.prenom} ${profileData.nom}`}
              onChange={(e) => {
                const parts = e.target.value.split(" ");
                setProfileData({ ...profileData, prenom: parts[0] || "", nom: parts.slice(1).join(" ") || "" });
              }}
              style={{ width: "100%", padding: "8px 12px", borderRadius: "var(--radius-sm)", border: "1px solid var(--border)", background: "var(--surface-2)", color: "var(--text-1)", fontSize: 13 }}
            />
          ) : (
            <p style={{ fontSize: 13, color: "var(--text-1)", margin: 0, padding: "8px 0" }}>{profileData.prenom} {profileData.nom}</p>
          )}
        </div>

        <div>
          <label style={{ display: "block", fontSize: 12, fontWeight: 500, color: "var(--text-3)", marginBottom: 4 }}>
            <Mail size={14} style={{ verticalAlign: "middle", marginRight: 4 }} /> Email
          </label>
          {isEditing ? (
            <input
              value={profileData.email}
              onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
              style={{ width: "100%", padding: "8px 12px", borderRadius: "var(--radius-sm)", border: "1px solid var(--border)", background: "var(--surface-2)", color: "var(--text-1)", fontSize: 13 }}
            />
          ) : (
            <p style={{ fontSize: 13, color: "var(--text-1)", margin: 0, padding: "8px 0" }}>{profileData.email}</p>
          )}
        </div>

        <div>
          <label style={{ display: "block", fontSize: 12, fontWeight: 500, color: "var(--text-3)", marginBottom: 4 }}>
            <Phone size={14} style={{ verticalAlign: "middle", marginRight: 4 }} /> Téléphone
          </label>
          {isEditing ? (
            <input
              value={profileData.telephone}
              onChange={(e) => setProfileData({ ...profileData, telephone: e.target.value })}
              placeholder="+228 XX XX XX XX"
              style={{ width: "100%", padding: "8px 12px", borderRadius: "var(--radius-sm)", border: "1px solid var(--border)", background: "var(--surface-2)", color: "var(--text-1)", fontSize: 13 }}
            />
          ) : (
            <p style={{ fontSize: 13, color: "var(--text-1)", margin: 0, padding: "8px 0" }}>{profileData.telephone || "Non renseigné"}</p>
          )}
        </div>

        <div>
          <label style={{ display: "block", fontSize: 12, fontWeight: 500, color: "var(--text-3)", marginBottom: 4 }}>
            <MapPin size={14} style={{ verticalAlign: "middle", marginRight: 4 }} /> Adresse
          </label>
          {isEditing ? (
            <textarea
              value={profileData.adresse}
              onChange={(e) => setProfileData({ ...profileData, adresse: e.target.value })}
              rows={2}
              placeholder="Votre adresse complète"
              style={{ width: "100%", padding: "8px 12px", borderRadius: "var(--radius-sm)", border: "1px solid var(--border)", background: "var(--surface-2)", color: "var(--text-1)", fontSize: 13, resize: "vertical" }}
            />
          ) : (
            <p style={{ fontSize: 13, color: "var(--text-1)", margin: 0, padding: "8px 0" }}>{profileData.adresse || "Non renseignée"}</p>
          )}
        </div>

        <div>
          <label style={{ display: "block", fontSize: 12, fontWeight: 500, color: "var(--text-3)", marginBottom: 4 }}>
            <Shield size={14} style={{ verticalAlign: "middle", marginRight: 4 }} /> Rôle
          </label>
          <p style={{ fontSize: 13, color: "var(--text-1)", margin: 0, padding: "8px 0" }}>
            <span style={{ padding: "2px 12px", borderRadius: "20px", fontSize: 12, fontWeight: 500, background: `${roleColor}15`, color: roleColor }}>
              {roleLabel}
            </span>
          </p>
        </div>

        {isEditing && (
          <div style={{ display: "flex", gap: 8, marginTop: 8, paddingTop: 16, borderTop: "1px solid var(--border)" }}>
            <button
              onClick={onSave}
              disabled={isLoading}
              style={{ flex: 1, padding: "10px 16px", borderRadius: "var(--radius-md)", border: "none", background: "var(--brand)", color: "white", fontSize: 13, fontWeight: 600, cursor: isLoading ? "not-allowed" : "pointer", opacity: isLoading ? 0.7 : 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}
            >
              {isLoading ? (
                <><div style={{ width: 16, height: 16, border: "2px solid white", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} /> Sauvegarde...</>
              ) : (
                <><Save size={16} /> Enregistrer</>
              )}
            </button>
            <button onClick={onCancel} style={{ flex: 1, padding: "10px 16px", borderRadius: "var(--radius-md)", border: "1px solid var(--border)", background: "transparent", color: "var(--text-2)", fontSize: 13, fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
              <X size={16} /> Annuler
            </button>
          </div>
        )}
      </div>
    </div>
  );
};