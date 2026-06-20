import { jsx as _jsx } from "react/jsx-runtime";
import { Check, Clock, AlertCircle, FileText } from "lucide-react";
export const getStatusConfig = (status) => {
    const configs = {
        generated: { label: "Généré", color: "#2ECC71", icon: _jsx(Check, { size: 14 }), bg: "#2ECC7115" },
        pending: { label: "En attente", color: "#F39C12", icon: _jsx(Clock, { size: 14 }), bg: "#F39C1215" },
        error: { label: "Erreur", color: "#E74C3C", icon: _jsx(AlertCircle, { size: 14 }), bg: "#E74C3C15" },
        draft: { label: "Brouillon", color: "#95A5A6", icon: _jsx(FileText, { size: 14 }), bg: "#95A5A615" },
    };
    // Retourne la configuration ou une valeur par défaut
    return configs[status] || {
        label: status,
        color: "var(--text-3)",
        icon: _jsx(FileText, { size: 14 }),
        bg: "var(--surface-2)"
    };
};
export const getTypeColor = (type) => {
    const colors = {
        ventes: "#3498DB",
        clients: "#2ECC71",
        leasing: "#E67E22",
        sav: "#9B59B6",
        financier: "#E74C3C",
        performance: "#8B5CF6",
    };
    return colors[type] || "#666";
};
export const getTypeIcon = (type) => {
    const icons = {
        ventes: _jsx(BarChart3, { size: 18 }),
        clients: _jsx(Users, { size: 18 }),
        leasing: _jsx(FileCheck, { size: 18 }),
        sav: _jsx(Bike, { size: 18 }),
        financier: _jsx(DollarSign, { size: 18 }),
        performance: _jsx(Activity, { size: 18 }),
    };
    return icons[type] || _jsx(FileText, { size: 18 });
};
export const calculateReportStats = (reports) => {
    const total = reports.length;
    const generated = reports.filter(r => r.status === "generated").length;
    const pending = reports.filter(r => r.status === "pending").length;
    const error = reports.filter(r => r.status === "error").length;
    const views = reports.reduce((sum, r) => sum + (r.views || 0), 0);
    const downloads = reports.reduce((sum, r) => sum + (r.downloads || 0), 0);
    return { total, generated, pending, error, views, downloads };
};
// Imports manquants
import { BarChart3, Users, FileCheck, Bike, DollarSign, Activity } from "lucide-react";
