import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
// src/presentation/components/layout/Topbar.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, ChevronDown, LogOut, User, Search, Settings, HelpCircle, Menu, } from "lucide-react";
import { useAuthStore } from "@/presentation/stores/authStore";
import { UserInfo } from "../UserInfo";
import { Role } from "@/core/constants/roles";
export const Header = ({ sidebarWidth, isMobile, isSidebarOpen, onToggleSidebar }) => {
    const [showUserMenu, setShowUserMenu] = useState(false);
    const [showNotifications, setShowNotifications] = useState(false);
    const [showSearch, setShowSearch] = useState(false);
    const { user, logout } = useAuthStore();
    const navigate = useNavigate();
    const handleLogout = async () => {
        await logout();
        navigate("/login");
    };
    const currentDate = new Date().toLocaleDateString("fr-FR", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });
    const getPageTitle = () => {
        if (!user)
            return "Tableau de bord";
        if (isMobile)
            return "EVAME";
        switch (user.role) {
            case Role.MANAGER: return "Tableau de bord Manager";
            case Role.DIRECTION: return "Tableau de bord Direction";
            case Role.COMMERCIAL: return "Espace Commercial";
            case Role.SAV: return "Espace SAV";
            default: return "Tableau de bord";
        }
    };
    const getRoleColor = () => {
        if (!user)
            return "var(--brand)";
        switch (user.role) {
            case Role.MANAGER: return "#CC2B2B";
            case Role.DIRECTION: return "#CC2B2B";
            case Role.COMMERCIAL: return "#CC2B2B";
            case Role.SAV: return "#CC2B2B";
            default: return "var(--brand)";
        }
    };
    const roleColor = getRoleColor();
    return (_jsxs("header", { className: "al-header", style: {
            position: "fixed",
            top: isMobile ? 8 : 12,
            left: isMobile ? 8 : sidebarWidth + 24,
            right: isMobile ? 8 : 24,
            transition: "left 0.3s cubic-bezier(0.4, 0, 0.2, 1), all 0.3s ease",
            zIndex: 30,
            padding: isMobile ? "0 12px" : "0 28px",
            height: isMobile ? "60px" : "68px",
            background: "var(--surface)",
            borderRadius: isMobile ? "8px" : "5px",
            border: "1px solid var(--border)",
            boxShadow: "0 4px 24px rgba(0, 0, 0, 0.06), 0 1px 3px rgba(0, 0, 0, 0.04)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
        }, children: [_jsxs("div", { style: {
                    display: "flex",
                    alignItems: "center",
                    gap: isMobile ? 10 : 16,
                    flex: 1,
                    minWidth: 0,
                }, children: [isMobile && (_jsx("button", { onClick: onToggleSidebar, style: {
                            padding: 8,
                            border: "none",
                            background: "none",
                            cursor: "pointer",
                            color: "var(--text-2)",
                            borderRadius: "var(--radius-sm)",
                            display: "flex",
                            alignItems: "center",
                        }, children: _jsx(Menu, { size: isMobile ? 22 : 20 }) })), _jsxs("div", { style: { display: "flex", flexDirection: "column", gap: "2px", minWidth: 0 }, children: [_jsxs("div", { style: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: isMobile ? 8 : 10,
                                    flexWrap: "wrap",
                                }, children: [!isMobile && (_jsx("div", { style: {
                                            width: "4px",
                                            height: "28px",
                                            borderRadius: "4px",
                                            background: roleColor,
                                            transition: "background 0.3s ease",
                                            flexShrink: 0,
                                        } })), _jsx("p", { style: {
                                            fontSize: isMobile ? "14px" : "16px",
                                            fontWeight: 700,
                                            color: "var(--text-1)",
                                            margin: 0,
                                            letterSpacing: "-0.02em",
                                            whiteSpace: "nowrap",
                                            overflow: "hidden",
                                            textOverflow: "ellipsis",
                                        }, children: getPageTitle() }), !isMobile && (_jsx("div", { style: {
                                            padding: "2px 10px",
                                            borderRadius: "20px",
                                            background: `${roleColor}15`,
                                            border: `1px solid ${roleColor}25`,
                                            fontSize: "9px",
                                            fontWeight: 600,
                                            color: roleColor,
                                            textTransform: "uppercase",
                                            letterSpacing: "0.05em",
                                            flexShrink: 0,
                                        }, children: user?.role || "Utilisateur" }))] }), !isMobile && (_jsx("p", { style: {
                                    fontSize: "11.5px",
                                    color: "var(--text-3)",
                                    margin: 0,
                                    paddingLeft: "14px",
                                    fontWeight: 500,
                                }, children: currentDate }))] })] }), _jsxs("div", { style: {
                    display: "flex",
                    alignItems: "center",
                    gap: isMobile ? 4 : 6,
                    flexShrink: 0,
                }, children: [!isMobile && (_jsxs("div", { style: {
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                            background: "var(--surface-2)",
                            padding: "6px 14px",
                            borderRadius: "var(--radius-lg)",
                            border: "1px solid var(--border)",
                            transition: "all 0.2s ease",
                        }, children: [_jsx(Search, { size: 16, style: { color: "var(--text-3)" } }), _jsx("input", { type: "text", placeholder: "Rechercher...", style: {
                                    border: "none",
                                    background: "transparent",
                                    outline: "none",
                                    fontSize: 12.5,
                                    padding: "4px 0",
                                    width: 160,
                                    color: "var(--text-1)",
                                    fontWeight: 500,
                                } }), _jsx("kbd", { style: {
                                    fontSize: "9px",
                                    color: "var(--text-3)",
                                    background: "var(--surface-3)",
                                    padding: "2px 6px",
                                    borderRadius: "4px",
                                    fontFamily: "var(--mono)",
                                }, children: "\u2318K" })] })), isMobile && (_jsx("button", { onClick: () => setShowSearch(!showSearch), style: {
                            padding: 8,
                            border: "none",
                            background: "none",
                            cursor: "pointer",
                            color: "var(--text-2)",
                            borderRadius: "var(--radius-sm)",
                        }, children: _jsx(Search, { size: 20 }) })), isMobile && showSearch && (_jsxs(_Fragment, { children: [_jsx("div", { style: { position: "fixed", inset: 0, zIndex: 40 }, onClick: () => setShowSearch(false) }), _jsx("div", { style: {
                                    position: "absolute",
                                    top: "100%",
                                    left: 0,
                                    right: 0,
                                    marginTop: 8,
                                    padding: 12,
                                    background: "var(--surface)",
                                    borderRadius: "var(--radius-lg)",
                                    border: "1px solid var(--border)",
                                    boxShadow: "0 12px 48px rgba(0, 0, 0, 0.12)",
                                    zIndex: 41,
                                }, children: _jsx("input", { type: "text", placeholder: "Rechercher...", autoFocus: true, style: {
                                        width: "100%",
                                        padding: "10px 14px",
                                        border: "1px solid var(--border)",
                                        borderRadius: "var(--radius-sm)",
                                        background: "var(--surface-2)",
                                        outline: "none",
                                        fontSize: 14,
                                        color: "var(--text-1)",
                                    } }) })] })), _jsxs("div", { style: { position: "relative" }, children: [_jsxs("button", { onClick: () => setShowNotifications(!showNotifications), style: {
                                    padding: isMobile ? 8 : 8,
                                    border: "1px solid var(--border)",
                                    background: "var(--surface-2)",
                                    cursor: "pointer",
                                    borderRadius: "var(--radius-lg)",
                                    position: "relative",
                                    color: "var(--text-2)",
                                    transition: "all 0.2s ease",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                }, children: [_jsx(Bell, { size: isMobile ? 18 : 18 }), _jsx("span", { style: {
                                            position: "absolute",
                                            top: 4,
                                            right: 4,
                                            width: 8,
                                            height: 8,
                                            background: "var(--brand)",
                                            borderRadius: "50%",
                                            border: "2px solid var(--surface)",
                                            animation: "pulse-dot 2s ease-in-out infinite",
                                        } })] }), showNotifications && (_jsxs(_Fragment, { children: [_jsx("div", { style: { position: "fixed", inset: 0, zIndex: 40 }, onClick: () => setShowNotifications(false) }), _jsxs("div", { className: "al-dropdown", style: {
                                            width: isMobile ? window.innerWidth - 16 : 320,
                                            borderRadius: "var(--radius-lg)",
                                            boxShadow: "0 12px 48px rgba(0, 0, 0, 0.12), 0 2px 8px rgba(0, 0, 0, 0.06)",
                                            border: "1px solid var(--border)",
                                            background: "var(--surface)",
                                            position: "absolute",
                                            right: isMobile ? -8 : 0,
                                            top: "calc(100% + 8px)",
                                            zIndex: 50,
                                            maxHeight: "80vh",
                                        }, children: [_jsxs("div", { style: {
                                                    padding: "12px 16px",
                                                    borderBottom: "1px solid var(--border)",
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "space-between",
                                                }, children: [_jsx("p", { style: {
                                                            fontSize: "12px",
                                                            fontWeight: 600,
                                                            color: "var(--text-1)",
                                                            margin: 0,
                                                        }, children: "Notifications" }), _jsx("span", { style: {
                                                            fontSize: "10px",
                                                            color: "var(--text-3)",
                                                            cursor: "pointer",
                                                            fontWeight: 500,
                                                        }, children: "Tout marquer comme lu" })] }), _jsx("div", { style: { maxHeight: 240, overflowY: "auto" }, children: [
                                                    { title: "Nouvelle vente enregistrée", time: "Il y a 5 min" },
                                                    { title: "Devis #1234 à valider", time: "Il y a 2 heures" },
                                                    { title: "Intervention SAV terminée", time: "Il y a 1 jour" },
                                                ].map((notif, i) => (_jsxs("div", { style: {
                                                        padding: "10px 16px",
                                                        borderBottom: i < 2 ? "1px solid var(--border)" : "none",
                                                        transition: "background 0.2s ease",
                                                        cursor: "pointer",
                                                    }, children: [_jsx("p", { style: { fontSize: 12, color: "var(--text-1)", margin: 0, fontWeight: 500 }, children: notif.title }), _jsx("p", { style: { fontSize: 10, color: "var(--text-3)", margin: "4px 0 0" }, children: notif.time })] }, i))) })] })] }))] }), _jsxs("div", { style: { position: "relative" }, children: [_jsxs("button", { onClick: () => setShowUserMenu(!showUserMenu), style: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: isMobile ? 6 : 10,
                                    padding: isMobile ? "4px 6px 4px 4px" : "4px 8px 4px 4px",
                                    borderRadius: "var(--radius-lg)",
                                    background: "var(--surface-2)",
                                    border: "1px solid var(--border)",
                                    cursor: "pointer",
                                    transition: "all 0.2s ease",
                                }, children: [_jsx(UserInfo, { user: user, role: user?.role, variant: "header", size: isMobile ? "sm" : "md" }), !isMobile && (_jsx(ChevronDown, { size: 14, style: {
                                            color: "var(--text-3)",
                                            transition: "transform 0.2s ease",
                                            transform: showUserMenu ? "rotate(180deg)" : "rotate(0)",
                                        } }))] }), showUserMenu && (_jsxs(_Fragment, { children: [_jsx("div", { style: { position: "fixed", inset: 0, zIndex: 40 }, onClick: () => setShowUserMenu(false) }), _jsxs("div", { className: "al-dropdown", style: {
                                            width: isMobile ? window.innerWidth - 16 : 260,
                                            borderRadius: "var(--radius-lg)",
                                            boxShadow: "0 12px 48px rgba(0, 0, 0, 0.12), 0 2px 8px rgba(0, 0, 0, 0.06)",
                                            border: "1px solid var(--border)",
                                            padding: "6px",
                                            background: "var(--surface)",
                                            position: "absolute",
                                            right: isMobile ? -8 : 0,
                                            top: "calc(100% + 8px)",
                                            zIndex: 50,
                                        }, children: [_jsxs("div", { style: {
                                                    padding: "12px 14px",
                                                    borderBottom: "1px solid var(--border)",
                                                    marginBottom: "4px",
                                                }, children: [_jsx("p", { style: {
                                                            fontSize: "10px",
                                                            fontWeight: 600,
                                                            color: "var(--text-3)",
                                                            textTransform: "uppercase",
                                                            letterSpacing: "0.05em",
                                                            margin: "0 0 2px",
                                                        }, children: "Connect\u00E9 en tant que" }), _jsx("p", { style: {
                                                            fontSize: "13px",
                                                            fontWeight: 600,
                                                            color: "var(--text-1)",
                                                            margin: 0,
                                                        }, children: user?.prenom ? `${user.prenom} ${user.nom}` : user?.nom || "Administrateur" }), _jsx("p", { style: {
                                                            fontSize: "11px",
                                                            color: "var(--text-2)",
                                                            margin: "2px 0 0",
                                                        }, children: user?.email })] }), [
                                                { icon: User, label: "Mon profil", path: "/profile" },
                                                { icon: Settings, label: "Paramètres", path: "/settings" },
                                                { icon: HelpCircle, label: "Aide & Support", path: null },
                                            ].map((item, i) => (_jsxs("button", { onClick: () => {
                                                    setShowUserMenu(false);
                                                    if (item.path)
                                                        navigate(item.path);
                                                }, style: {
                                                    display: "flex",
                                                    alignItems: "center",
                                                    gap: "10px",
                                                    width: "100%",
                                                    padding: "8px 12px",
                                                    borderRadius: "var(--radius-sm)",
                                                    background: "none",
                                                    border: "none",
                                                    cursor: "pointer",
                                                    fontSize: "12px",
                                                    fontWeight: 500,
                                                    color: "var(--text-2)",
                                                    transition: "all 0.2s ease",
                                                }, children: [_jsx(item.icon, { size: 14 }), item.label] }, i))), _jsx("div", { style: {
                                                    height: "1px",
                                                    background: "var(--border)",
                                                    margin: "4px 0",
                                                } }), _jsxs("button", { onClick: () => {
                                                    setShowUserMenu(false);
                                                    handleLogout();
                                                }, style: {
                                                    display: "flex",
                                                    alignItems: "center",
                                                    gap: "10px",
                                                    width: "100%",
                                                    padding: "8px 12px",
                                                    borderRadius: "var(--radius-sm)",
                                                    background: "none",
                                                    border: "none",
                                                    cursor: "pointer",
                                                    fontSize: "12px",
                                                    fontWeight: 500,
                                                    color: "var(--danger)",
                                                    transition: "all 0.2s ease",
                                                }, children: [_jsx(LogOut, { size: 14 }), "D\u00E9connexion"] })] })] }))] })] }), _jsx("style", { children: `
        @keyframes pulse-dot {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.2); opacity: 0.7; }
        }
        
        .al-dropdown {
          animation: slideDown 0.2s ease;
        }
        
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      ` })] }));
};
