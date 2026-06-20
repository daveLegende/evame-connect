import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/presentation/pages/profile/ProfilePage.tsx (version finale refactorisée)
import { useEffect, useState, useMemo } from "react";
import { TrendingUp, Users, Bike, Briefcase, Building } from "lucide-react";
import { useAuthStore } from "@/presentation/stores/authStore";
import { useDashboardStore } from "@/presentation/stores/dashboardStore";
import { Role } from "@/core/constants/roles";
import { Check, AlertCircle } from "lucide-react";
import { ProfileAvatar } from "@/presentation/components/profile/ProfileAvatar";
import { ProfileForm } from "@/presentation/components/profile/ProfileForm";
import { ProfileHeader } from "@/presentation/components/profile/ProfileHeader";
import { RoleInfoCard } from "@/presentation/components/profile/RoleInfoCard";
import { SecurityCard } from "@/presentation/components/profile/SecurityCard";
import { StatsCard } from "@/presentation/components/profile/StatCard";
export const ProfilePage = () => {
    const { user } = useAuthStore();
    const { stats: dashboardStats, refreshDashboard } = useDashboardStore();
    const [isEditing, setIsEditing] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [profileData, setProfileData] = useState({
        nom: user?.nom || '',
        prenom: user?.prenom || '',
        email: user?.email || '',
        telephone: '',
        adresse: '',
    });
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    useEffect(() => { refreshDashboard(); }, []);
    const roleColor = {
        [Role.MANAGER]: '#CC2B2B',
        [Role.DIRECTION]: '#2C3E50',
        [Role.COMMERCIAL]: '#3498DB',
        [Role.SAV]: '#2ECC71',
    }[user?.role] || '#95A5A6';
    const roleLabel = {
        [Role.MANAGER]: 'Manager',
        [Role.DIRECTION]: 'Direction',
        [Role.COMMERCIAL]: 'Commercial',
        [Role.SAV]: 'SAV',
    }[user?.role] || 'Utilisateur';
    const roleIcon = {
        [Role.MANAGER]: _jsx(Briefcase, { size: 18 }),
        [Role.DIRECTION]: _jsx(Building, { size: 18 }),
        [Role.COMMERCIAL]: _jsx(Users, { size: 18 }),
        [Role.SAV]: _jsx(Bike, { size: 18 }),
    }[user?.role] || _jsx(Briefcase, { size: 18 });
    const roleData = useMemo(() => {
        const base = {
            matricule: `EMP-${String(Math.floor(Math.random() * 10000)).padStart(4, '0')}`,
            secteur: 'Lomé, Togo',
            specialite: ['Maintenance', 'Diagnostic'],
            tauxSatisfaction: 4.8,
            interventionsRealisees: 127,
            objectifAnnuel: 50000000,
            performancesTotal: 89,
        };
        switch (user?.role) {
            case Role.COMMERCIAL:
                return { ...base, secteur: 'Région Maritime', specialite: ['Ventes', 'Leasing'], objectifAnnuel: 75000000, performancesTotal: dashboardStats?.nombreVentesMois || 42 };
            case Role.SAV:
                return { ...base, specialite: ['Diagnostic', 'Réparation', 'Maintenance'], tauxSatisfaction: 4.9, interventionsRealisees: dashboardStats?.motosEnStock || 156 };
            case Role.MANAGER:
                return { ...base, secteur: 'National', specialite: ['Management', 'Stratégie'], objectifAnnuel: 200000000, performancesTotal: dashboardStats?.contratsActifs || 78 };
            case Role.DIRECTION:
                return { ...base, secteur: 'Siège Social', specialite: ['Direction', 'Finance', 'Stratégie'], objectifAnnuel: 500000000, performancesTotal: dashboardStats?.chiffreAffairesMois || 450000 };
            default:
                return base;
        }
    }, [user?.role, dashboardStats]);
    const stats = useMemo(() => {
        if (!dashboardStats)
            return null;
        switch (user?.role) {
            case Role.SAV:
                return { total: dashboardStats.motosEnStock || 0, enCours: Math.round((dashboardStats.motosEnStock || 0) * 0.3), terminees: Math.round((dashboardStats.motosEnStock || 0) * 0.6), satisfaction: 4.8 };
            case Role.COMMERCIAL:
                return { total: dashboardStats.nombreVentesMois || 0, montantTotal: dashboardStats.chiffreAffairesMois || 0, leasing: dashboardStats.contratsActifs || 0, enAttente: Math.round((dashboardStats.nombreVentesMois || 0) * 0.15) };
            case Role.MANAGER:
                return { total: (dashboardStats.nombreVentesMois || 0) + (dashboardStats.contratsActifs || 0), montantTotal: dashboardStats.chiffreAffairesMois || 0, enCours: dashboardStats.contratsActifs || 0, terminees: dashboardStats.nombreVentesMois || 0 };
            case Role.DIRECTION:
                return { total: (dashboardStats.nombreVentesMois || 0) + (dashboardStats.contratsActifs || 0), montantTotal: dashboardStats.chiffreAffairesMois || 0, leasing: dashboardStats.contratsActifs || 0, enAttente: dashboardStats.alertesStockFaible?.length || 0 };
            default:
                return null;
        }
    }, [user?.role, dashboardStats]);
    const handleSave = async () => {
        setIsLoading(true);
        try {
            await new Promise(r => setTimeout(r, 1500));
            setSuccessMessage('Profil mis à jour avec succès !');
            setIsEditing(false);
        }
        catch {
            setErrorMessage('Erreur lors de la mise à jour du profil');
        }
        finally {
            setIsLoading(false);
        }
    };
    const handleCancel = () => {
        setIsEditing(false);
        setProfileData({ nom: user?.nom || '', prenom: user?.prenom || '', email: user?.email || '', telephone: '', adresse: '' });
    };
    if (!user)
        return _jsx("div", { style: { display: "flex", alignItems: "center", justifyContent: "center", height: "60vh" }, children: _jsx("p", { style: { color: "var(--text-2)" }, children: "Veuillez vous connecter pour acc\u00E9der \u00E0 votre profil" }) });
    return (_jsxs("div", { style: { maxWidth: 1200, margin: "0 auto", padding: "24px 28px" }, children: [_jsx(ProfileHeader, { onRefresh: refreshDashboard, onEdit: () => setIsEditing(true), isEditing: isEditing }), successMessage && _jsxs("div", { style: { padding: "12px 16px", borderRadius: "var(--radius-md)", background: "#2ECC7115", border: "1px solid #2ECC71", color: "#2ECC71", marginBottom: 20, display: "flex", alignItems: "center", gap: 8 }, children: [_jsx(Check, { size: 18 }), successMessage] }), errorMessage && _jsxs("div", { style: { padding: "12px 16px", borderRadius: "var(--radius-md)", background: "#E74C3C15", border: "1px solid #E74C3C", color: "#E74C3C", marginBottom: 20, display: "flex", alignItems: "center", gap: 8 }, children: [_jsx(AlertCircle, { size: 18 }), errorMessage] }), _jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }, children: [_jsxs("div", { children: [_jsx(ProfileAvatar, { initials: `${user.prenom?.[0] || ''}${user.nom?.[0] || ''}`, roleColor: roleColor, roleLabel: roleLabel }), _jsx(ProfileForm, { profileData: profileData, setProfileData: setProfileData, isEditing: isEditing, isLoading: isLoading, roleLabel: roleLabel, roleColor: roleColor, onSave: handleSave, onCancel: handleCancel })] }), _jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 20 }, children: [_jsx(RoleInfoCard, { icon: roleIcon, title: "Informations professionnelles", data: [
                                    ...(roleData.matricule ? [{ label: 'Matricule', value: roleData.matricule }] : []),
                                    ...(roleData.secteur ? [{ label: 'Secteur', value: roleData.secteur }] : []),
                                    ...(roleData.specialite ? [{ label: 'Spécialités', value: roleData.specialite.join(', ') }] : []),
                                    ...(roleData.tauxSatisfaction ? [{ label: 'Taux de satisfaction', value: `⭐ ${roleData.tauxSatisfaction}/5` }] : []),
                                    ...(roleData.interventionsRealisees !== undefined ? [{ label: 'Interventions réalisées', value: roleData.interventionsRealisees }] : []),
                                    ...(roleData.objectifAnnuel !== undefined ? [{ label: 'Objectif annuel', value: `${roleData.objectifAnnuel.toLocaleString()} FCFA` }] : []),
                                    ...(roleData.performancesTotal !== undefined ? [{ label: 'Performance totale', value: `${roleData.performancesTotal} unités` }] : []),
                                ] }), stats && (_jsx(StatsCard, { icon: _jsx(TrendingUp, { size: 18, style: { color: roleColor } }), title: "Statistiques", stats: user?.role === Role.SAV || user?.role === Role.MANAGER
                                    ? [
                                        { label: 'Total', value: stats.total },
                                        { label: 'En cours', value: stats.enCours || 0, color: '#F39C12' },
                                        { label: 'Terminés', value: stats.terminees || 0, color: '#2ECC71' },
                                        { label: '⭐ Satisfaction', value: stats.satisfaction || 0, color: '#F1C40F' },
                                    ]
                                    : [
                                        { label: 'Ventes totales', value: stats.total || 0 },
                                        { label: 'CA total', value: `${(stats.montantTotal || 0).toLocaleString()} FCFA`, color: '#2ECC71' },
                                        { label: 'En leasing', value: stats.leasing || 0, color: '#3498DB' },
                                        { label: 'En attente', value: stats.enAttente || 0, color: '#F39C12' },
                                    ], columns: 4 })), _jsx(SecurityCard, { roleColor: roleColor })] })] }), _jsx("style", { children: `
        @keyframes spin { to { transform: rotate(360deg); } }
        @media (max-width: 768px) {
          .profile-root { padding: 16px !important; }
          .profile-grid { grid-template-columns: 1fr !important; }
        }
      ` })] }));
};
export default ProfilePage;
