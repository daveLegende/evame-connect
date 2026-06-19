// src/presentation/pages/techniciens/components/TechnicienBadges.tsx
export const StatusBadge = ({ actif }: { actif?: boolean }) => {
  if (actif) {
    return (
      <span style={{ padding: "2px 10px", borderRadius: 12, fontSize: 10, fontWeight: 600, background: "#2ECC7115", color: "#2ECC71" }}>
        <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#2ECC71", display: "inline-block", marginRight: 4 }} />
        Actif
      </span>
    );
  }
  return (
    <span style={{ padding: "2px 10px", borderRadius: 12, fontSize: 10, fontWeight: 600, background: "#E74C3C15", color: "#E74C3C" }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#E74C3C", display: "inline-block", marginRight: 4 }} />
      Inactif
    </span>
  );
};

export const SpecialiteBadge = ({ specialite }: { specialite: string }) => {
  const colors: Record<string, { bg: string; color: string; label: string }> = {
    mecanique: { bg: "#E67E2215", color: "#E67E22", label: "Mécanique" },
    electronique: { bg: "#3498DB15", color: "#3498DB", label: "Électronique" },
    carrosserie: { bg: "#9B59B615", color: "#9B59B6", label: "Carrosserie" },
    diagnostic: { bg: "#2ECC7115", color: "#2ECC71", label: "Diagnostic" },
    generaliste: { bg: "#1ABC9C15", color: "#1ABC9C", label: "Généraliste" },
  };
  const style = colors[specialite] || { bg: "#95A5A615", color: "#95A5A6", label: specialite };
  return (
    <span style={{ padding: "2px 8px", borderRadius: 12, fontSize: 10, fontWeight: 500, background: style.bg, color: style.color, border: `1px solid ${style.color}25`, whiteSpace: "nowrap" }}>
      {style.label}
    </span>
  );
};

export const NiveauBadge = ({ niveau }: { niveau: string }) => {
  const colors: Record<string, { bg: string; color: string; label: string }> = {
    junior: { bg: "#F39C1215", color: "#F39C12", label: "Junior" },
    confirmé: { bg: "#3498DB15", color: "#3498DB", label: "Confirmé" },
    expert: { bg: "#E74C3C15", color: "#E74C3C", label: "Expert" },
  };
  const style = colors[niveau] || { bg: "#95A5A615", color: "#95A5A6", label: niveau };
  return (
    <span style={{ padding: "2px 10px", borderRadius: 12, fontSize: 11, fontWeight: 500, background: style.bg, color: style.color }}>
      {style.label}
    </span>
  );
};