// src/presentation/components/UserAvatar.tsx

import React from "react";

interface UserAvatarProps {
  user: {
    prenom?: string;
    nom?: string;
    email?: string;
  } | null;
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
  className?: string;
}

export const UserAvatar = ({
  user,
  size = "md",
  onClick,
  className = "",
}: UserAvatarProps) => {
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

  const sizeMap = {
    sm: { size: 28, fontSize: 10 },
    md: { size: 32, fontSize: 12 },
    lg: { size: 40, fontSize: 14 },
  };

  const { size: avatarSize, fontSize } = sizeMap[size];

  return (
    <div
      className={`al-user-avatar ${className}`}
      style={{
        width: avatarSize,
        height: avatarSize,
        borderRadius: "var(--radius-sm)",
        background: "var(--brand)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
        fontWeight: 700,
        fontSize,
        flexShrink: 0,
        cursor: onClick ? "pointer" : "default",
      }}
      onClick={onClick}
    >
      {getInitials()}
    </div>
  );
};

export default UserAvatar;