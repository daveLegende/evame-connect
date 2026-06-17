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
} from "lucide-react";
import { useAuthStore } from "@/presentation/stores/authStore";
import UserInfo from "../UserInfo";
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
];

const commercialNav: NavGroup[] = [
  {
    items: [
      { label: "Mes clients",          icon: Users,         path: ROUTES.CLIENTS },
      { label: "Catalogue motos",      icon: Bike,          path: ROUTES.MOTOS },
      { label: "Nouvelle vente",       icon: PlusCircle,    path: ROUTES.VENTE_CREATE },
      { label: "Mes ventes",           icon: Receipt,       path: ROUTES.VENTES },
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
}

export const Sidebar = ({ isOpen, onToggle }: SidebarProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  const sidebarW = isOpen ? 240 : 64;

  const role = (user?.role as Role) ?? Role.MANAGER;
  const groups: NavGroup[] = navByRole[role] ?? managerNav;

  const handleLogout = async () => {
    await logout();
    navigate(ROUTES.LOGIN);
  };

  return (
    <aside
      style={{
        position: "fixed",
        inset: "0 auto 0 0",
        zIndex: 40,
        width: sidebarW,
        background: "var(--surface)",
        borderRight: "1px solid var(--border)",
        display: "flex",
        flexDirection: "column",
        transition: "width var(--transition)",
        overflow: "hidden",
      }}
    >
      {/* Brand */}
      <div
        className="al-brand"
        style={{
          height: 80,
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "16px",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <img
          src="/image.png"
          alt="EVAME"
          style={{
            width: isOpen ? 150 : 36,
            height: isOpen ? 150 : 36,
            objectFit: "contain",
          }}
        />
      </div>

      {/* Nav */}
      <nav
        className="al-nav"
        style={{
          flex: 1,
          overflowY: "auto",
          overflowX: "hidden",
          padding: "12px 8px",
          scrollbarWidth: "none",
        }}
      >
        {groups.map((group, gi) => (
          <div className="al-nav__group" key={gi} style={{ marginBottom: 4 }}>
            {isOpen && group.label && (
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
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`al-nav__item${isActive ? " active" : ""}${!isOpen ? " al-nav__item--center" : ""}`}
                  title={!isOpen ? item.label : undefined}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 9,
                    padding: "7px 8px",
                    borderRadius: "var(--radius-md)",
                    fontSize: 12.5,
                    fontWeight: 500,
                    color: isActive ? "var(--brand)" : "var(--text-2)",
                    textDecoration: "none",
                    transition: "background var(--transition), color var(--transition)",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    position: "relative",
                    background: isActive ? "var(--brand-light)" : "transparent",
                    justifyContent: !isOpen ? "center" : "flex-start",
                  }}
                >
                  <Icon size={18} />
                  {isOpen && (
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
          padding: 12,
          borderTop: "1px solid var(--border)",
          display: "flex",
          flexDirection: "column",
          gap: 4,
        }}
      >
        {isOpen && user && (
          <UserInfo 
            user={user} 
            role={role} 
            variant="sidebar"
          />
        )}

        {!isOpen && user && (
          <div style={{ display: "flex", justifyContent: "center", padding: "4px 0" }}>
            <UserAvatar user={user} size="md" />
          </div>
        )}

        <button
          onClick={handleLogout}
          className={`al-footer-btn danger${!isOpen ? " al-footer-btn--center" : ""}`}
          title={!isOpen ? "Déconnexion" : undefined}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 9,
            padding: "7px 8px",
            borderRadius: "var(--radius-md)",
            fontSize: 12.5,
            fontWeight: 500,
            color: "var(--text-2)",
            background: "none",
            border: "none",
            cursor: "pointer",
            width: "100%",
            transition: "background var(--transition), color var(--transition)",
            whiteSpace: "nowrap",
            overflow: "hidden",
            justifyContent: !isOpen ? "center" : "flex-start",
          }}
        >
          <LogOut size={18} />
          {isOpen && "Déconnexion"}
        </button>

        <button
          onClick={onToggle}
          className={`al-footer-btn${!isOpen ? " al-footer-btn--center" : ""}`}
          title={!isOpen ? "Développer" : undefined}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 9,
            padding: "7px 8px",
            borderRadius: "var(--radius-md)",
            fontSize: 12.5,
            fontWeight: 500,
            color: "var(--text-2)",
            background: "none",
            border: "none",
            cursor: "pointer",
            width: "100%",
            transition: "background var(--transition), color var(--transition)",
            whiteSpace: "nowrap",
            overflow: "hidden",
            justifyContent: !isOpen ? "center" : "flex-start",
          }}
        >
          {isOpen ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
          {isOpen && "Réduire"}
        </button>
      </div>
    </aside>
  );
};