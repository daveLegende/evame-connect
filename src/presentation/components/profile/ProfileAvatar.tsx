// src/presentation/pages/profile/components/ProfileAvatar.tsx
import { Camera } from "lucide-react";

interface ProfileAvatarProps {
  initials: string;
  roleColor: string;
  roleLabel: string;
}

export const ProfileAvatar = ({ initials, roleColor, roleLabel }: ProfileAvatarProps) => {
  return (
    <div style={{ padding: 24, background: "var(--surface)", borderRadius: "var(--radius-md)", border: "1px solid var(--border)", marginBottom: 20 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
        <div style={{ position: "relative", width: 100, height: 100, borderRadius: "50%", background: roleColor, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, fontWeight: 700, color: "white", flexShrink: 0 }}>
          {initials}
          <div style={{ position: "absolute", bottom: 0, right: 0, width: 32, height: 32, borderRadius: "50%", background: "var(--surface)", border: "2px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", transition: "all 0.2s ease" }}
            onMouseEnter={(e) => e.currentTarget.style.background = "var(--surface-2)"}
            onMouseLeave={(e) => e.currentTarget.style.background = "var(--surface)"}>
            <Camera size={16} style={{ color: "var(--text-2)" }} />
          </div>
        </div>
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "var(--text-1)", margin: 0 }}>{initials}</h2>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 4, flexWrap: "wrap" }}>
            <span style={{ padding: "2px 12px", borderRadius: "20px", fontSize: 11, fontWeight: 600, background: `${roleColor}15`, color: roleColor, border: `1px solid ${roleColor}25` }}>
              {roleLabel}
            </span>
            <span style={{ fontSize: 12, color: "#2ECC71", display: "flex", alignItems: "center", gap: 4 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#2ECC71", display: "inline-block" }} /> Actif
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};