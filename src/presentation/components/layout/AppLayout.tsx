import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Header } from "./Topbar";
import { useAuthStore } from "@/presentation/stores/authStore";
import { ProtectedRoute } from "../shared/ProtectedRoute";
// import "../../../presentation/styles/global.css";

const SIDEBAR_OPEN = 240;
const SIDEBAR_CLOSED = 64;

export const AppLayout = () => {
  const { user } = useAuthStore();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => setIsSidebarOpen((v) => !v);
  const sidebarWidth = isSidebarOpen ? SIDEBAR_OPEN : SIDEBAR_CLOSED;

  if (!user) return null;

  return (
    <ProtectedRoute>

        <div className="al-root">
          <Sidebar isOpen={isSidebarOpen} onToggle={toggleSidebar} />

          <div
            style={{
              marginLeft: sidebarWidth,
              flex: 1,
              display: "flex",
              flexDirection: "column",
              height: "100vh",
              overflow: "hidden",
              transition: "margin-left var(--transition)",
            }}
          >
            <Header sidebarWidth={sidebarWidth} />

            <main
              style={{
                flex: 1,
                overflowY: "auto",
                overflowX: "hidden",
                background: "var(--surface-2)",
                paddingTop: 56,
              }}
            >
              <div style={{ padding: 24 }}>
                <Outlet />
              </div>
            </main>
          </div>
        </div>
    </ProtectedRoute>
  );
};