import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
// src/presentation/components/layout/Sidebar.tsx
import { Link, useLocation, useNavigate } from "react-router-dom";
import { LayoutDashboard, BarChart2, FileText, Users, Bike, Receipt, FileSignature, Wrench, ClipboardList, PlusCircle, ChevronLeft, ChevronRight, X, ShieldAlert, } from "lucide-react";
import { useAuthStore } from "@/presentation/stores/authStore";
import { UserInfo } from "../UserInfo";
import UserAvatar from "../UserAvatar";
import { ROUTES } from "@/core/constants/routes";
import { Role } from "@/core/constants/roles";
// ---------- Navigation par rôle ----------
const managerNav = [
    {
        label: "Pilotage",
        items: [
            { label: "Tableau de bord", icon: LayoutDashboard, path: ROUTES.DASHBOARD },
            { label: "Statistiques", icon: BarChart2, path: ROUTES.STATISTIQUES },
            { label: "Reporting", icon: FileText, path: ROUTES.REPORTING },
        ],
    },
    {
        label: "Commercial",
        items: [
            { label: "Gestion clients", icon: Users, path: ROUTES.CLIENTS },
            { label: "Catalogue motos", icon: Bike, path: ROUTES.MOTOS },
            { label: "Toutes les ventes", icon: Receipt, path: ROUTES.VENTES },
        ],
    },
    {
        label: "Contrats & SAV",
        items: [
            { label: "Leasing — suivi global", icon: FileSignature, path: ROUTES.LEASING },
            { label: "SAV — suivi global", icon: Wrench, path: ROUTES.SAV },
        ],
    },
    {
        label: "Gestion des équipes",
        items: [
            { label: "Commerciaux", icon: Users, path: ROUTES.COMMERCIAUX },
            { label: "Techniciens SAV", icon: ShieldAlert, path: ROUTES.TECHNICIENS }
        ],
    },
];
const commercialNav = [
    {
        items: [
            { label: "Mes clients", icon: Users, path: ROUTES.CLIENTS },
            { label: "Catalogue motos", icon: Bike, path: ROUTES.MOTOS },
            { label: "Mes ventes", icon: Receipt, path: ROUTES.VENTES },
            { label: "Nouvelle vente", icon: PlusCircle, path: ROUTES.VENTE_CREATE },
            { label: "Mes contrats leasing", icon: FileSignature, path: ROUTES.LEASING },
        ],
    },
];
const savNav = [
    {
        items: [
            { label: "Mes interventions", icon: ClipboardList, path: ROUTES.SAV },
            { label: "Nouvelle intervention", icon: PlusCircle, path: ROUTES.SAV_CREATE },
            { label: "Catalogue motos", icon: Bike, path: ROUTES.MOTOS },
        ],
    },
];
// Navigation pour la Direction
const directionNav = [
    {
        label: "Pilotage",
        items: [
            { label: "Tableau de bord", icon: LayoutDashboard, path: ROUTES.DASHBOARD },
            { label: "Statistiques", icon: BarChart2, path: ROUTES.STATISTIQUES },
            { label: "Reporting", icon: FileText, path: ROUTES.REPORTING },
        ],
    },
    {
        label: "Commercial",
        items: [
            { label: "Clients", icon: Users, path: ROUTES.CLIENTS },
            { label: "Catalogue motos", icon: Bike, path: ROUTES.MOTOS },
            { label: "Toutes les ventes", icon: Receipt, path: ROUTES.VENTES },
        ],
    },
    {
        label: "SAV & Leasing",
        items: [
            { label: "Contrats leasing", icon: FileSignature, path: ROUTES.LEASING },
            { label: "Interventions SAV", icon: Wrench, path: ROUTES.SAV },
        ],
    },
    {
        label: "Gestion des ressources humaines",
        items: [
            { label: "Commerciaux", icon: Users, path: ROUTES.COMMERCIAUX },
            { label: "Techniciens SAV", icon: Wrench, path: ROUTES.TECHNICIENS },
        ],
    },
];
const navByRole = {
    [Role.MANAGER]: managerNav,
    [Role.COMMERCIAL]: commercialNav,
    [Role.SAV]: savNav,
    [Role.DIRECTION]: directionNav,
};
export const Sidebar = ({ isOpen, onToggle, isMobile, isTablet, windowWidth }) => {
    const location = useLocation();
    const navigate = useNavigate();
    const { user, logout } = useAuthStore();
    const sidebarW = isMobile ? 280 : (isOpen ? 240 : 64);
    const isVisible = isMobile ? isOpen : true;
    const role = user?.role ?? Role.MANAGER;
    const groups = navByRole[role] ?? managerNav;
    const handleLogout = async () => {
        await logout();
        navigate(ROUTES.LOGIN);
    };
    // Mobile overlay
    if (isMobile && !isOpen) {
        return null;
    }
    return (_jsxs(_Fragment, { children: [isMobile && isOpen && (_jsx("div", { onClick: onToggle, style: {
                    position: "fixed",
                    inset: 0,
                    zIndex: 39,
                    background: "rgba(0,0,0,0.5)",
                    backdropFilter: "blur(4px)",
                    animation: "fadeIn 0.3s ease",
                } })), _jsxs("aside", { style: {
                    position: "fixed",
                    inset: "0 auto 0 0",
                    zIndex: 40,
                    width: isMobile ? 280 : sidebarW,
                    background: "var(--surface)",
                    borderRight: "1px solid var(--border)",
                    display: "flex",
                    flexDirection: "column",
                    transition: "width 0.3s cubic-bezier(0.4, 0, 0.2, 1), transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                    overflow: "hidden",
                    transform: isMobile && !isOpen ? "translateX(-100%)" : "translateX(0)",
                    boxShadow: isMobile && isOpen ? "4px 0 24px rgba(0,0,0,0.15)" : "none",
                }, children: [_jsxs("div", { className: "al-brand", style: {
                            height: isMobile ? 72 : 80,
                            flexShrink: 0,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            padding: isMobile ? "12px 16px" : "16px",
                            borderBottom: "1px solid var(--border)",
                        }, children: [_jsx("img", { src: "/evame.png", alt: "EVAME", style: {
                                    width: isMobile ? 120 : (isOpen ? 150 : 36),
                                    height: isMobile ? 120 : (isOpen ? 150 : 36),
                                    objectFit: "contain",
                                    transition: "width 0.3s ease, height 0.3s ease",
                                } }), isMobile && (_jsx("button", { onClick: onToggle, style: {
                                    padding: 8,
                                    border: "none",
                                    background: "none",
                                    cursor: "pointer",
                                    color: "var(--text-2)",
                                    borderRadius: "var(--radius-sm)",
                                }, children: _jsx(X, { size: 24 }) }))] }), _jsx("nav", { className: "al-nav", style: {
                            flex: 1,
                            overflowY: "auto",
                            overflowX: "hidden",
                            padding: isMobile ? "12px 8px" : "12px 8px",
                            scrollbarWidth: "none",
                        }, children: groups.map((group, gi) => (_jsxs("div", { className: "al-nav__group", style: { marginBottom: 4 }, children: [(isOpen || isMobile) && group.label && (_jsx("span", { className: "al-nav__label", style: {
                                        fontSize: 9.5,
                                        fontWeight: 600,
                                        color: "var(--text-3)",
                                        textTransform: "uppercase",
                                        letterSpacing: "0.09em",
                                        padding: "8px 8px 4px",
                                        whiteSpace: "nowrap",
                                        overflow: "hidden",
                                        display: "block",
                                    }, children: group.label })), group.items.map((item) => {
                                    const isActive = location.pathname === item.path;
                                    const Icon = item.icon;
                                    const showLabel = isOpen || isMobile;
                                    return (_jsxs(Link, { to: item.path, onClick: isMobile ? onToggle : undefined, className: `al-nav__item${isActive ? " active" : ""}${!showLabel ? " al-nav__item--center" : ""}`, title: !showLabel ? item.label : undefined, style: {
                                            display: "flex",
                                            alignItems: "center",
                                            gap: showLabel ? 9 : 0,
                                            padding: isMobile ? "10px 12px" : "7px 8px",
                                            borderRadius: "var(--radius-md)",
                                            fontSize: isMobile ? 14 : 12.5,
                                            fontWeight: 500,
                                            color: isActive ? "var(--brand)" : "var(--text-2)",
                                            textDecoration: "none",
                                            transition: "background 0.2s ease, color 0.2s ease",
                                            whiteSpace: "nowrap",
                                            overflow: "hidden",
                                            position: "relative",
                                            background: isActive ? "var(--brand-light)" : "transparent",
                                            justifyContent: !showLabel ? "center" : "flex-start",
                                            minHeight: isMobile ? 44 : 36,
                                        }, children: [_jsx(Icon, { size: isMobile ? 20 : 18 }), showLabel && (_jsxs(_Fragment, { children: [_jsx("span", { style: { flex: 1 }, children: item.label }), isActive && (_jsx("span", { className: "al-nav__pip", style: {
                                                            width: 5,
                                                            height: 5,
                                                            borderRadius: "50%",
                                                            background: "var(--brand)",
                                                            marginLeft: "auto",
                                                            flexShrink: 0,
                                                        } }))] }))] }, item.path));
                                })] }, gi))) }), _jsxs("div", { className: "al-sidebar__footer", style: {
                            flexShrink: 0,
                            padding: isMobile ? 12 : 12,
                            borderTop: "1px solid var(--border)",
                            display: "flex",
                            flexDirection: "column",
                            gap: 4,
                        }, children: [(isOpen || isMobile) && user && (_jsx(UserInfo, { user: user, role: role, variant: "sidebar" })), !isOpen && !isMobile && user && (_jsx("div", { style: { display: "flex", justifyContent: "center", padding: "4px 0" }, children: _jsx(UserAvatar, { user: user, size: "md" }) })), !isMobile && (_jsxs("button", { onClick: onToggle, className: `al-footer-btn${!isOpen ? " al-footer-btn--center" : ""}`, title: !isOpen ? "Développer" : undefined, style: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: isOpen ? 9 : 0,
                                    padding: "7px 8px",
                                    borderRadius: "var(--radius-md)",
                                    fontSize: 12.5,
                                    fontWeight: 500,
                                    color: "var(--text-2)",
                                    background: "none",
                                    border: "none",
                                    cursor: "pointer",
                                    width: "100%",
                                    transition: "background 0.2s ease, color 0.2s ease",
                                    whiteSpace: "nowrap",
                                    overflow: "hidden",
                                    justifyContent: !isOpen ? "center" : "flex-start",
                                    minHeight: 36,
                                }, children: [isOpen ? _jsx(ChevronLeft, { size: 18 }) : _jsx(ChevronRight, { size: 18 }), isOpen && "Réduire"] }))] })] }), _jsx("style", { children: `
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      ` })] }));
};
