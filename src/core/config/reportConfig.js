import { jsx as _jsx } from "react/jsx-runtime";
import { Check, Clock, AlertCircle, FileText } from "lucide-react";
export const STATUS_CONFIG = {
    generated: { label: "Généré", color: "#2ECC71", icon: _jsx(Check, { size: 14 }), bg: "#2ECC7115" },
    pending: { label: "En attente", color: "#F39C12", icon: _jsx(Clock, { size: 14 }), bg: "#F39C1215" },
    error: { label: "Erreur", color: "#E74C3C", icon: _jsx(AlertCircle, { size: 14 }), bg: "#E74C3C15" },
    draft: { label: "Brouillon", color: "#95A5A6", icon: _jsx(FileText, { size: 14 }), bg: "#95A5A615" },
};
export const TYPE_COLORS = {
    ventes: "#3498DB",
    clients: "#2ECC71",
    leasing: "#E67E22",
    sav: "#9B59B6",
    financier: "#E74C3C",
    performance: "#8B5CF6",
};
export const TYPE_LABELS = {
    ventes: "Ventes",
    clients: "Clients",
    leasing: "Leasing",
    sav: "SAV",
    financier: "Financier",
    performance: "Performance",
};
