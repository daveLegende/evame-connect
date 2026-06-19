// src/presentation/components/layout/Sidebar.tsx

import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  BarChart2,
  FileText,
  Users,
  Bike,
  Receipt,
  FileSignature,
  Wrench,
  ClipboardList,
  PlusCircle,
  LogOut,
  ChevronLeft,
  ChevronRight,
  type LucideIcon,
  X,
  ShieldAlert,
} from "lucide-react";
import { useAuthStore } from "@/presentation/stores/authStore";
import { UserInfo } from "../UserInfo";
import UserAvatar from "../UserAvatar";
import { ROUTES } from "@/core/constants/routes";
import { Role } from "@/core/constants/roles";

// ---------- Types ----------
interface NavItem {
  label: string;
  icon: LucideIcon;
  path: string;
}

interface NavGroup {
  label?: string;
  items: NavItem[];
}

// ---------- Navigation par rôle ----------
const managerNav: NavGroup[] = [
  {
    label: "Pilotage",
    items: [
      { label: "Tableau de bord", icon: LayoutDashboard, path: ROUTES.DASHBOARD },
      { label: "Statistiques",    icon: BarChart2,       path: ROUTES.STATISTIQUES },
      { label: "Reporting",       icon: FileText,        path: ROUTES.REPORTING },
    ],
  },
  {
    label: "Commercial",
    items: [
      { label: "Gestion clients",   icon: Users,   path: ROUTES.CLIENTS },
      { label: "Catalogue motos",   icon: Bike,    path: ROUTES.MOTOS },
      { label: "Toutes les ventes", icon: Receipt, path: ROUTES.VENTES },
    ],
  },
  {
    label: "Contrats & SAV",
    items: [
      { label: "Leasing — suivi global", icon: FileSignature, path: ROUTES.LEASING },
      { label: "SAV — suivi global",     icon: Wrench,        path: ROUTES.SAV },
    ],
  },
  {
    label: "Gestion des équipes",
    items: [
      { label: "Commerciaux",      icon: Users,    path: ROUTES.COMMERCIAUX },
      { label: "Techniciens SAV",  icon: ShieldAlert,   path: ROUTES.TECHNICIENS }
    ],
  },
];

const commercialNav: NavGroup[] = [
  {
    items: [
      { label: "Mes clients",          icon: Users,         path: ROUTES.CLIENTS },
      { label: "Catalogue motos",      icon: Bike,          path: ROUTES.MOTOS },
      { label: "Mes ventes",           icon: Receipt,       path: ROUTES.VENTES },
      { label: "Nouvelle vente",       icon: PlusCircle,    path: ROUTES.VENTE_CREATE },
      { label: "Mes contrats leasing", icon: FileSignature, path: ROUTES.LEASING },
    ],
  },
];

const savNav: NavGroup[] = [
  {
    items: [
      { label: "Mes interventions",     icon: ClipboardList, path: ROUTES.SAV },
      { label: "Nouvelle intervention", icon: PlusCircle,    path: ROUTES.SAV_CREATE },
      { label: "Catalogue motos",       icon: Bike,          path: ROUTES.MOTOS },
    ],
  },
];

// Navigation pour la Direction
const directionNav: NavGroup[] = [
  {
    label: "Pilotage",
    items: [
      { label: "Tableau de bord", icon: LayoutDashboard, path: ROUTES.DASHBOARD },
      { label: "Statistiques",    icon: BarChart2,       path: ROUTES.STATISTIQUES },
      { label: "Reporting",       icon: FileText,        path: ROUTES.REPORTING },
    ],
  },
  {
    label: "Commercial",
    items: [
      { label: "Clients",          icon: Users,   path: ROUTES.CLIENTS },
      { label: "Catalogue motos",  icon: Bike,    path: ROUTES.MOTOS },
      { label: "Toutes les ventes", icon: Receipt, path: ROUTES.VENTES },
    ],
  },
  {
    label: "SAV & Leasing",
    items: [
      { label: "Contrats leasing", icon: FileSignature, path: ROUTES.LEASING },
      { label: "Interventions SAV", icon: Wrench,        path: ROUTES.SAV },
    ],
  },
  {
    label: "Gestion des ressources humaines",
    items: [
      { label: "Commerciaux",          icon: Users,    path: ROUTES.COMMERCIAUX },
      { label: "Techniciens SAV",      icon: Wrench,   path: ROUTES.TECHNICIENS },
    ],
  },
];

const navByRole: Record<Role, NavGroup[]> = {
  [Role.MANAGER]: managerNav,
  [Role.COMMERCIAL]: commercialNav,
  [Role.SAV]: savNav,
  [Role.DIRECTION]: directionNav,
};

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  isMobile: boolean;
  isTablet: boolean;
  windowWidth: number;
}

export const Sidebar = ({ 
  isOpen, 
  onToggle, 
  isMobile, 
  isTablet,
  windowWidth 
}: SidebarProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  const sidebarW = isMobile ? 280 : (isOpen ? 240 : 64);
  const isVisible = isMobile ? isOpen : true;

  const role = (user?.role as Role) ?? Role.MANAGER;
  const groups: NavGroup[] = navByRole[role] ?? managerNav;

  const handleLogout = async () => {
    await logout();
    navigate(ROUTES.LOGIN);
  };

  // Mobile overlay
  if (isMobile && !isOpen) {
    return null;
  }

  return (
    <>
      {/* Mobile overlay */}
      {isMobile && isOpen && (
        <div
          onClick={onToggle}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 39,
            background: "rgba(0,0,0,0.5)",
            backdropFilter: "blur(4px)",
            animation: "fadeIn 0.3s ease",
          }}
        />
      )}

      <aside
        style={{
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
        }}
      >
        {/* Brand */}
        <div
          className="al-brand"
          style={{
            height: isMobile ? 72 : 80,
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: isMobile ? "12px 16px" : "16px",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <img
            src="/evame.png"
            alt="EVAME"
            style={{
              width: isMobile ? 120 : (isOpen ? 150 : 36),
              height: isMobile ? 120 : (isOpen ? 150 : 36),
              objectFit: "contain",
              transition: "width 0.3s ease, height 0.3s ease",
            }}
          />
          
          {/* Mobile close button */}
          {isMobile && (
            <button
              onClick={onToggle}
              style={{
                padding: 8,
                border: "none",
                background: "none",
                cursor: "pointer",
                color: "var(--text-2)",
                borderRadius: "var(--radius-sm)",
              }}
            >
              <X size={24} />
            </button>
          )}
        </div>

        {/* Nav */}
        <nav
          className="al-nav"
          style={{
            flex: 1,
            overflowY: "auto",
            overflowX: "hidden",
            padding: isMobile ? "12px 8px" : "12px 8px",
            scrollbarWidth: "none",
          }}
        >
          {groups.map((group, gi) => (
            <div className="al-nav__group" key={gi} style={{ marginBottom: 4 }}>
              {(isOpen || isMobile) && group.label && (
                <span
                  className="al-nav__label"
                  style={{
                    fontSize: 9.5,
                    fontWeight: 600,
                    color: "var(--text-3)",
                    textTransform: "uppercase",
                    letterSpacing: "0.09em",
                    padding: "8px 8px 4px",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    display: "block",
                  }}
                >
                  {group.label}
                </span>
              )}

              {group.items.map((item) => {
                const isActive = location.pathname === item.path;
                const Icon = item.icon;
                const showLabel = isOpen || isMobile;
                
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={isMobile ? onToggle : undefined}
                    className={`al-nav__item${isActive ? " active" : ""}${!showLabel ? " al-nav__item--center" : ""}`}
                    title={!showLabel ? item.label : undefined}
                    style={{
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
                    }}
                  >
                    <Icon size={isMobile ? 20 : 18} />
                    {showLabel && (
                      <>
                        <span style={{ flex: 1 }}>{item.label}</span>
                        {isActive && (
                          <span
                            className="al-nav__pip"
                            style={{
                              width: 5,
                              height: 5,
                              borderRadius: "50%",
                              background: "var(--brand)",
                              marginLeft: "auto",
                              flexShrink: 0,
                            }}
                          />
                        )}
                      </>
                    )}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div
          className="al-sidebar__footer"
          style={{
            flexShrink: 0,
            padding: isMobile ? 12 : 12,
            borderTop: "1px solid var(--border)",
            display: "flex",
            flexDirection: "column",
            gap: 4,
          }}
        >
          {(isOpen || isMobile) && user && (
            <UserInfo 
              user={user} 
              role={role} 
              variant="sidebar"
            />
          )}

          {!isOpen && !isMobile && user && (
            <div style={{ display: "flex", justifyContent: "center", padding: "4px 0" }}>
              <UserAvatar user={user} size="md" />
            </div>
          )}

          {/* <button
            onClick={handleLogout}
            className={`al-footer-btn danger${!isOpen && !isMobile ? " al-footer-btn--center" : ""}`}
            title={!isOpen && !isMobile ? "Déconnexion" : undefined}
            style={{
              display: "flex",
              alignItems: "center",
              gap: (isOpen || isMobile) ? 9 : 0,
              padding: isMobile ? "10px 12px" : "7px 8px",
              borderRadius: "var(--radius-md)",
              fontSize: isMobile ? 14 : 12.5,
              fontWeight: 500,
              color: "var(--text-2)",
              background: "none",
              border: "none",
              cursor: "pointer",
              width: "100%",
              transition: "background 0.2s ease, color 0.2s ease",
              whiteSpace: "nowrap",
              overflow: "hidden",
              justifyContent: (!isOpen && !isMobile) ? "center" : "flex-start",
              minHeight: isMobile ? 44 : 36,
            }}
          >
            <LogOut size={isMobile ? 20 : 18} />
            {(isOpen || isMobile) && "Déconnexion"}
          </button> */}

          {!isMobile && (
            <button
              onClick={onToggle}
              className={`al-footer-btn${!isOpen ? " al-footer-btn--center" : ""}`}
              title={!isOpen ? "Développer" : undefined}
              style={{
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
              }}
            >
              {isOpen ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
              {isOpen && "Réduire"}
            </button>
          )}
        </div>
      </aside>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </>
  );
};