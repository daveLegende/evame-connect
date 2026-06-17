// src/presentation/components/UserInfo.tsx

import React from "react";

interface UserInfoProps {
  user: {
    prenom?: string;
    nom?: string;
    email?: string;
    role?: string;
  } | null;
  role?: string;
  variant?: "sidebar" | "header" | "compact";
  showRole?: boolean;
  onClick?: () => void;
  className?: string;
}

export const UserInfo = ({
  user,
  role = "Utilisateur",
  variant = "sidebar",
  showRole = true,
  onClick,
  className = "",
}: UserInfoProps) => {
  // Récupère les initiales (prénom + nom)
  const getInitials = (): string => {
    if (user?.prenom && user?.nom) {
      return `${user.prenom[0]}${user.nom[0]}`.toUpperCase();
    }
    if (user?.prenom) {
      return user.prenom[0].toUpperCase();
    }
    if (user?.nom) {
      return user.nom[0].toUpperCase();
    }
    if (user?.email) {
      return user.email[0].toUpperCase();
    }
    return "U";
  };

  // Récupère le nom complet
  const getFullName = (): string => {
    if (user?.prenom && user?.nom) {
      return `${user.prenom} ${user.nom}`;
    }
    if (user?.nom) {
      return user.nom;
    }
    if (user?.email) {
      return user.email.split("@")[0];
    }
    return "Utilisateur";
  };

  // Styles selon la variante
  const getStyles = () => {
    switch (variant) {
      case "header":
        return {
          container: {
            display: "flex",
            alignItems: "center",
            gap: "10px",
            cursor: onClick ? "pointer" : "default",
          },
          avatar: {
            width: "32px",
            height: "32px",
            borderRadius: "var(--radius-sm)",
            background: "var(--brand)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            fontWeight: 700,
            fontSize: "12px",
            flexShrink: 0,
          },
          info: {
            display: "flex",
            flexDirection: "column" as const,
            alignItems: "flex-start",
            lineHeight: 1.3,
          },
          name: {
            fontSize: "12px",
            fontWeight: 600,
            color: "var(--text-1)",
            margin: 0,
          },
          role: {
            fontSize: "10px",
            fontWeight: 600,
            color: "var(--brand)",
            margin: 0,
            textTransform: "uppercase" as const,
            letterSpacing: "0.05em",
          },
        };
      case "compact":
        return {
          container: {
            display: "flex",
            alignItems: "center",
            gap: "8px",
            cursor: onClick ? "pointer" : "default",
          },
          avatar: {
            width: "28px",
            height: "28px",
            borderRadius: "var(--radius-sm)",
            background: "var(--brand)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            fontWeight: 700,
            fontSize: "10px",
            flexShrink: 0,
          },
          info: {
            display: "flex",
            flexDirection: "column" as const,
            alignItems: "flex-start",
            lineHeight: 1.2,
          },
          name: {
            fontSize: "11px",
            fontWeight: 500,
            color: "var(--text-1)",
            margin: 0,
          },
          role: {
            fontSize: "9px",
            fontWeight: 500,
            color: "var(--text-3)",
            margin: 0,
          },
        };
      case "sidebar":
      default:
        return {
          container: {
            display: "flex",
            alignItems: "center",
            gap: "10px",
            padding: "6px 8px",
            marginBottom: "4px",
            borderRadius: "var(--radius-md)",
            background: "var(--brand-faint)",
            cursor: onClick ? "pointer" : "default",
          },
          avatar: {
            width: "32px",
            height: "32px",
            borderRadius: "var(--radius-sm)",
            background: "var(--brand)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            fontWeight: 700,
            fontSize: "12px",
            flexShrink: 0,
          },
          info: {
            flex: 1,
            minWidth: 0,
          },
          name: {
            fontSize: "12px",
            fontWeight: 600,
            color: "var(--text-1)",
            margin: 0,
            whiteSpace: "nowrap" as const,
            overflow: "hidden",
            textOverflow: "ellipsis",
          },
          role: {
            fontSize: "10px",
            fontWeight: 600,
            color: "var(--brand)",
            margin: 0,
            textTransform: "uppercase" as const,
            letterSpacing: "0.05em",
          },
        };
    }
  };

  const styles = getStyles();

  return (
    <div
      className={`al-user-info ${className}`}
      style={styles.container}
      onClick={onClick}
    >
      <div style={styles.avatar}>{getInitials()}</div>
      <div style={styles.info}>
        <p style={styles.name}>{getFullName()}</p>
        {showRole && (
          <p style={styles.role}>{role || user?.role || "Utilisateur"}</p>
        )}
      </div>
    </div>
  );
};

export default UserInfo;