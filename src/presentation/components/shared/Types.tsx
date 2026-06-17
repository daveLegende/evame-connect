// ── Shared Types ───────────────────────────────────────────────────────────

export interface NavItem {
  label: string;
  icon: string;
  hasChevron?: boolean;
}

export interface StatCard {
  label: string;
  value: string;
  change: string;
  positive: boolean;
  iconClass: string;
  iconBg: string;
  iconColor: string;
}

// ── Navigation Data ────────────────────────────────────────────────────────

export const NAV_MAIN: NavItem[] = [
  { label: "Dashboard", icon: "ti-layout-dashboard" },
  { label: "Radar Chart", icon: "ti-chart-radar" },
];

export const NAV_AUTH: NavItem[] = [
  { label: "Login", icon: "ti-login" },
  { label: "Register", icon: "ti-user-plus" },
  { label: "Auth Pages", icon: "ti-shield-lock", hasChevron: true },
];

export const NAV_EXTRA: NavItem[] = [
  { label: "Solar Icon", icon: "ti-sun" },
  { label: "Tabler Icon", icon: "ti-table" },
  { label: "Sample Page", icon: "ti-file-text" },
];