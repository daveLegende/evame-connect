import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/presentation/components/layout/AppLayout.tsx
import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Header } from "./Topbar";
import { useAuthStore } from "@/presentation/stores/authStore";
import { ProtectedRoute } from "../shared/ProtectedRoute";
const SIDEBAR_OPEN = 240;
const SIDEBAR_CLOSED = 64;
const SIDEBAR_MOBILE = 0;
const BREAKPOINT_TABLET = 1024;
const BREAKPOINT_MOBILE = 768;
export const AppLayout = () => {
    const { user } = useAuthStore();
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);
    useEffect(() => {
        const handleResize = () => {
            const width = window.innerWidth;
            setWindowWidth(width);
            // Auto-close sidebar on mobile
            if (width < BREAKPOINT_TABLET) {
                setIsSidebarOpen(false);
            }
            else {
                setIsSidebarOpen(true);
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);
    const toggleSidebar = () => setIsSidebarOpen((v) => !v);
    const getSidebarWidth = () => {
        if (windowWidth < BREAKPOINT_MOBILE) {
            return isSidebarOpen ? SIDEBAR_OPEN : SIDEBAR_MOBILE;
        }
        return isSidebarOpen ? SIDEBAR_OPEN : SIDEBAR_CLOSED;
    };
    const sidebarWidth = getSidebarWidth();
    const isMobile = windowWidth < BREAKPOINT_MOBILE;
    const isTablet = windowWidth >= BREAKPOINT_MOBILE && windowWidth < BREAKPOINT_TABLET;
    if (!user)
        return null;
    return (_jsx(ProtectedRoute, { children: _jsxs("div", { className: "al-root", children: [_jsx(Sidebar, { isOpen: isSidebarOpen, onToggle: toggleSidebar, isMobile: isMobile, isTablet: isTablet, windowWidth: windowWidth }), _jsxs("div", { style: {
                        marginLeft: isMobile && !isSidebarOpen ? 0 : sidebarWidth,
                        flex: 1,
                        display: "flex",
                        flexDirection: "column",
                        height: "100vh",
                        overflow: "hidden",
                        transition: "margin-left 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                    }, children: [_jsx(Header, { sidebarWidth: sidebarWidth, isMobile: isMobile, isSidebarOpen: isSidebarOpen, onToggleSidebar: toggleSidebar }), _jsx("main", { style: {
                                flex: 1,
                                overflowY: "auto",
                                overflowX: "hidden",
                                background: "var(--surface-2)",
                                paddingTop: isMobile ? 70 : 56,
                            }, children: _jsx("div", { style: {
                                    padding: isMobile ? "12px" : isTablet ? "16px" : "24px",
                                    maxWidth: "1400px",
                                    margin: "0 auto",
                                    width: "100%",
                                }, children: _jsx(Outlet, {}) }) })] })] }) }));
};
