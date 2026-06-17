// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { 
//   Bell, 
//   ChevronDown, 
//   LogOut, 
//   User,
//   Search
// } from "lucide-react";
// import { useAuthStore } from "@/presentation/stores/authStore";
// import UserInfo from "../UserInfo";

// interface HeaderProps {
//   sidebarWidth: number;
// }

// export const Header = ({ sidebarWidth }: HeaderProps) => {
//   const [showUserMenu, setShowUserMenu] = useState(false);
//   const [showNotifications, setShowNotifications] = useState(false);
//   const { user, logout } = useAuthStore();
//   const navigate = useNavigate();

//   const getInitials = () => {
//     if (user?.nom) {
//       const parts = user.nom.split(' ');
//       return parts.map((n: string) => n[0]).join('').toUpperCase().slice(0, 2);
//     }
//     if (user?.email) return user.email.substring(0, 2).toUpperCase();
//     return 'AD';
//   };

//   const getDisplayName = () => {
//     if (user?.nom) return user.nom;
//     if (user?.email) {
//       const name = user.email.split('@')[0];
//       return name.length > 16 ? name.substring(0, 13) + '…' : name;
//     }
//     return 'Admin';
//   };

//   const handleLogout = async () => {
//     await logout();
//     navigate("/login");
//   };

//   const currentDate = new Date().toLocaleDateString("fr-FR", { 
//     weekday: "long", 
//     year: "numeric", 
//     month: "long", 
//     day: "numeric" 
//   });

//   return (
//     <header 
//       className="al-header"
//       style={{
//         position: "fixed",
//         top: 10,
//         left: sidebarWidth + 20,
//         right: 20,
//         transition: "left var(--transition)",
//         zIndex: 30,
//         padding: "0 24px", // 👈 Marge horizontale de 24px
//       }}
//     >
//       <div>
//         <p className="al-header__title">Tableau de bord</p>
//         <p className="al-header__date">{currentDate}</p>
//       </div>

//       <div className="al-header__actions">
//         {/* Search */}
//         <div style={{ 
//           display: "flex", 
//           alignItems: "center", 
//           gap: 6,
//           background: "var(--surface-2)",
//           padding: "4px 12px",
//           borderRadius: "var(--radius-md)",
//           border: "1px solid var(--border)"
//         }}>
//           <Search size={16} style={{ color: "var(--text-3)" }} />
//           <input
//             type="text"
//             placeholder="Rechercher..."
//             style={{
//               border: "none",
//               background: "transparent",
//               outline: "none",
//               fontSize: 12,
//               padding: "4px 0",
//               width: 140,
//               color: "var(--text-1)"
//             }}
//           />
//         </div>

//         {/* Notifications */}
//         <div style={{ position: "relative" }}>
//           <button
//             onClick={() => setShowNotifications(!showNotifications)}
//             style={{
//               padding: 6,
//               border: "none",
//               background: "none",
//               cursor: "pointer",
//               borderRadius: "var(--radius-sm)",
//               position: "relative",
//               color: "var(--text-2)"
//             }}
//           >
//             <Bell size={18} />
//             <span style={{
//               position: "absolute",
//               top: 4,
//               right: 4,
//               width: 7,
//               height: 7,
//               background: "var(--brand)",
//               borderRadius: "50%",
//               border: "2px solid var(--surface)"
//             }} />
//           </button>

//           {showNotifications && (
//             <>
//               <div 
//                 style={{ position: "fixed", inset: 0, zIndex: 40 }}
//                 onClick={() => setShowNotifications(false)}
//               />
//               <div className="al-dropdown" style={{ width: 280 }}>
//                 <div className="al-dropdown__header">
//                   <p className="al-dropdown__label">Notifications</p>
//                 </div>
//                 <div style={{ maxHeight: 200, overflowY: "auto" }}>
//                   <div style={{ padding: "8px 10px", borderBottom: "1px solid var(--border)" }}>
//                     <p style={{ fontSize: 12, color: "var(--text-1)" }}>Nouvelle vente enregistrée</p>
//                     <p style={{ fontSize: 10, color: "var(--text-3)" }}>Il y a 5 min</p>
//                   </div>
//                   <div style={{ padding: "8px 10px", borderBottom: "1px solid var(--border)" }}>
//                     <p style={{ fontSize: 12, color: "var(--text-1)" }}>Devis #1234 à valider</p>
//                     <p style={{ fontSize: 10, color: "var(--text-3)" }}>Il y a 2 heures</p>
//                   </div>
//                 </div>
//               </div>
//             </>
//           )}
//         </div>

//         {/* User menu */}
//         <div style={{ position: "relative" }}>
//           <button
//             onClick={() => setShowUserMenu(!showUserMenu)}
//             className="al-user-btn"
//           >
//             <UserInfo 
//               user={user} 
//               role={user?.role}
//               variant="header"
//             />
//             <ChevronDown size={14} style={{ color: "var(--text-3)" }} />
//           </button>

//           {showUserMenu && (
//             <>
//               <div 
//                 style={{ position: "fixed", inset: 0, zIndex: 40 }}
//                 onClick={() => setShowUserMenu(false)}
//               />
//               <div className="al-dropdown">
//                 <div className="al-dropdown__header">
//                   <p className="al-dropdown__label">Connecté en tant que</p>
//                   <p className="al-dropdown__uname">{user?.nom || "Administrateur"}</p>
//                   <p className="al-dropdown__email">{user?.email}</p>
//                 </div>
//                 <button
//                   className="al-dropdown__item"
//                   onClick={() => { 
//                     setShowUserMenu(false); 
//                     navigate("/profile"); 
//                   }}
//                 >
//                   <User size={14} style={{ marginRight: 8 }} />
//                   Mon profil
//                 </button>
//                 <div className="al-dropdown__sep" />
//                 <button
//                   className="al-dropdown__item danger"
//                   onClick={() => { 
//                     setShowUserMenu(false); 
//                     handleLogout(); 
//                   }}
//                 >
//                   <LogOut size={14} style={{ marginRight: 8 }} />
//                   Déconnexion
//                 </button>
//               </div>
//             </>
//           )}
//         </div>
//       </div>
//     </header>
//   );
// };

// src/presentation/components/layout/Topbar.tsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Bell, 
  ChevronDown, 
  LogOut, 
  User,
  Search,
  Settings,
  HelpCircle,
} from "lucide-react";
import { useAuthStore } from "@/presentation/stores/authStore";
import UserInfo from "../UserInfo";
import { Role } from "@/core/constants/roles";

interface HeaderProps {
  sidebarWidth: number;
}

export const Header = ({ sidebarWidth }: HeaderProps) => {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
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
    if (!user) return "Tableau de bord";
    switch (user.role as Role) {
      case Role.MANAGER: return "Tableau de bord Manager";
      case Role.DIRECTION: return "Tableau de bord Direction";
      case Role.COMMERCIAL: return "Espace Commercial";
      case Role.SAV: return "Espace SAV";
      default: return "Tableau de bord";
    }
  };

  const getRoleColor = () => {
    if (!user) return "var(--brand)";
    switch (user.role as Role) {
      case Role.MANAGER: return "#CC2B2B";
      case Role.DIRECTION: return "#CC2B2B";
      case Role.COMMERCIAL: return "#CC2B2B";
      case Role.SAV: return "#CC2B2B";
      default: return "var(--brand)";
    }
  };

  const roleColor = getRoleColor();

  return (
    <header 
      className="al-header"
      style={{
        position: "fixed",
        top: 12,
        left: sidebarWidth + 24,
        right: 24,
        transition: "left var(--transition), all 0.3s ease",
        zIndex: 30,
        padding: "0 28px",
        height: "68px",
        background: "var(--surface)",
        borderRadius: "5px",
        border: "1px solid var(--border)",
        boxShadow: "0 4px 24px rgba(0, 0, 0, 0.06), 0 1px 3px rgba(0, 0, 0, 0.04)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      {/* Left section - Title & Date */}
      <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            width: "4px",
            height: "28px",
            borderRadius: "4px",
            background: roleColor,
            transition: "background 0.3s ease",
          }} />
          <p style={{
            fontSize: "16px",
            fontWeight: 700,
            color: "var(--text-1)",
            margin: 0,
            letterSpacing: "-0.02em",
          }}>
            {getPageTitle()}
          </p>
          <div style={{
            padding: "2px 10px",
            borderRadius: "20px",
            background: `${roleColor}15`,
            border: `1px solid ${roleColor}25`,
            fontSize: "9px",
            fontWeight: 600,
            color: roleColor,
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}>
            {user?.role || "Utilisateur"}
          </div>
        </div>
        <p style={{
          fontSize: "11.5px",
          color: "var(--text-3)",
          margin: 0,
          paddingLeft: "14px",
          fontWeight: 500,
        }}>
          {currentDate}
        </p>
      </div>

      {/* Right section - Actions */}
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "6px",
      }}>
        {/* Search */}
        <div style={{ 
          display: "flex", 
          alignItems: "center", 
          gap: 8,
          background: "var(--surface-2)",
          padding: "6px 14px",
          borderRadius: "var(--radius-lg)",
          border: "1px solid var(--border)",
          transition: "all 0.2s ease",
        }}>
          <Search size={16} style={{ color: "var(--text-3)" }} />
          <input
            type="text"
            placeholder="Rechercher..."
            style={{
              border: "none",
              background: "transparent",
              outline: "none",
              fontSize: 12.5,
              padding: "4px 0",
              width: 160,
              color: "var(--text-1)",
              fontWeight: 500,
            }}
          />
          <kbd style={{
            fontSize: "9px",
            color: "var(--text-3)",
            background: "var(--surface-3)",
            padding: "2px 6px",
            borderRadius: "4px",
            fontFamily: "var(--mono)",
          }}>
            ⌘K
          </kbd>
        </div>

        {/* Notifications */}
        <div style={{ position: "relative" }}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            style={{
              padding: "8px",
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
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "var(--surface-3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "var(--surface-2)";
            }}
          >
            <Bell size={18} />
            <span style={{
              position: "absolute",
              top: 4,
              right: 4,
              width: 8,
              height: 8,
              background: "var(--brand)",
              borderRadius: "50%",
              border: "2px solid var(--surface)",
              animation: "pulse-dot 2s ease-in-out infinite",
            }} />
          </button>

          {showNotifications && (
            <>
              <div 
                style={{ position: "fixed", inset: 0, zIndex: 40 }}
                onClick={() => setShowNotifications(false)}
              />
              <div className="al-dropdown" style={{ 
                width: 320,
                borderRadius: "var(--radius-lg)",
                boxShadow: "0 12px 48px rgba(0, 0, 0, 0.12), 0 2px 8px rgba(0, 0, 0, 0.06)",
                border: "1px solid var(--border)",
                background: "var(--surface)",
                position: "absolute",
                right: 0,
                top: "calc(100% + 8px)",
                zIndex: 50,
              }}>
                <div style={{
                  padding: "12px 16px",
                  borderBottom: "1px solid var(--border)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}>
                  <p style={{
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "var(--text-1)",
                    margin: 0,
                  }}>
                    Notifications
                  </p>
                  <span style={{
                    fontSize: "10px",
                    color: "var(--text-3)",
                    cursor: "pointer",
                    fontWeight: 500,
                  }}>
                    Tout marquer comme lu
                  </span>
                </div>
                <div style={{ maxHeight: 240, overflowY: "auto" }}>
                  {[
                    { title: "Nouvelle vente enregistrée", time: "Il y a 5 min" },
                    { title: "Devis #1234 à valider", time: "Il y a 2 heures" },
                    { title: "Intervention SAV terminée", time: "Il y a 1 jour" },
                  ].map((notif, i) => (
                    <div 
                      key={i}
                      style={{ 
                        padding: "10px 16px", 
                        borderBottom: i < 2 ? "1px solid var(--border)" : "none",
                        transition: "background 0.2s ease",
                        cursor: "pointer",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = "var(--surface-2)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "transparent";
                      }}
                    >
                      <p style={{ fontSize: 12, color: "var(--text-1)", margin: 0, fontWeight: 500 }}>
                        {notif.title}
                      </p>
                      <p style={{ fontSize: 10, color: "var(--text-3)", margin: "4px 0 0" }}>
                        {notif.time}
                      </p>
                    </div>
                  ))}
                </div>
                <div style={{
                  padding: "8px 16px",
                  borderTop: "1px solid var(--border)",
                  textAlign: "center",
                }}>
                  <button style={{
                    background: "none",
                    border: "none",
                    fontSize: "11px",
                    fontWeight: 500,
                    color: "var(--brand)",
                    cursor: "pointer",
                  }}>
                    Voir toutes les notifications →
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* User menu */}
        <div style={{ position: "relative" }}>
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "4px 8px 4px 4px",
              borderRadius: "var(--radius-lg)",
              background: "var(--surface-2)",
              border: "1px solid var(--border)",
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "var(--surface-3)";
              e.currentTarget.style.borderColor = roleColor;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "var(--surface-2)";
              e.currentTarget.style.borderColor = "var(--border)";
            }}
          >
            <UserInfo 
              user={user} 
              role={user?.role}
              variant="header"
            />
            <ChevronDown size={14} style={{ 
              color: "var(--text-3)",
              transition: "transform 0.2s ease",
              transform: showUserMenu ? "rotate(180deg)" : "rotate(0)",
            }} />
          </button>

          {showUserMenu && (
            <>
              <div 
                style={{ position: "fixed", inset: 0, zIndex: 40 }}
                onClick={() => setShowUserMenu(false)}
              />
              <div className="al-dropdown" style={{
                width: 260,
                borderRadius: "var(--radius-lg)",
                boxShadow: "0 12px 48px rgba(0, 0, 0, 0.12), 0 2px 8px rgba(0, 0, 0, 0.06)",
                border: "1px solid var(--border)",
                padding: "6px",
                background: "var(--surface)",
                position: "absolute",
                right: 0,
                top: "calc(100% + 8px)",
                zIndex: 50,
              }}>
                <div style={{
                  padding: "12px 14px",
                  borderBottom: "1px solid var(--border)",
                  marginBottom: "4px",
                }}>
                  <p style={{
                    fontSize: "10px",
                    fontWeight: 600,
                    color: "var(--text-3)",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    margin: "0 0 2px",
                  }}>
                    Connecté en tant que
                  </p>
                  <p style={{
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "var(--text-1)",
                    margin: 0,
                  }}>
                    {user?.prenom ? `${user.prenom} ${user.nom}` : user?.nom || "Administrateur"}
                  </p>
                  <p style={{
                    fontSize: "11px",
                    color: "var(--text-2)",
                    margin: "2px 0 0",
                  }}>
                    {user?.email}
                  </p>
                </div>

                {[
                  { icon: User, label: "Mon profil", path: "/profile" },
                  { icon: Settings, label: "Paramètres", path: "/settings" },
                  { icon: HelpCircle, label: "Aide & Support", path: null },
                ].map((item, i) => (
                  <button
                    key={i}
                    onClick={() => { 
                      setShowUserMenu(false); 
                      if (item.path) navigate(item.path); 
                    }}
                    style={{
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
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "var(--surface-2)";
                      e.currentTarget.style.color = "var(--text-1)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "transparent";
                      e.currentTarget.style.color = "var(--text-2)";
                    }}
                  >
                    <item.icon size={14} />
                    {item.label}
                  </button>
                ))}

                <div style={{
                  height: "1px",
                  background: "var(--border)",
                  margin: "4px 0",
                }} />

                <button
                  onClick={() => { 
                    setShowUserMenu(false); 
                    handleLogout(); 
                  }}
                  style={{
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
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "var(--danger-bg)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                  }}
                >
                  <LogOut size={14} />
                  Déconnexion
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      <style>{`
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
      `}</style>
    </header>
  );
};