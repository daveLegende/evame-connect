// src/presentation/pages/settings/SettingsPage.tsx

import { useState, useEffect } from "react";
import {
  Settings,
  Bell,
  Lock,
  Palette,
  Globe,
  Moon,
  Sun,
  Smartphone,
  Mail,
  MessageSquare,
  Shield,
  Eye,
  EyeOff,
  Save,
  Check,
  AlertCircle,
  Database,
  RefreshCw,
  Download,
  Upload,
  Trash2,
  User,
  Clock,
  Calendar,
  FileText,
  BarChart3,
  Users,
  Bike,
  DollarSign,
  Megaphone,
  Link,
  Zap,
} from "lucide-react";
import { useAuthStore } from "@/presentation/stores/authStore";
import { Role } from "@/core/constants/roles";

interface SettingsData {
  // Préférences générales
  theme: 'light' | 'dark' | 'system';
  language: 'fr' | 'en';
  timezone: string;
  
  // Notifications
  emailNotifications: boolean;
  pushNotifications: boolean;
  smsNotifications: boolean;
  marketingEmails: boolean;
  
  // Affichage
  compactMode: boolean;
  showAnimations: boolean;
  defaultView: 'dashboard' | 'list' | 'calendar';
  
  // Sécurité
  twoFactorAuth: boolean;
  sessionTimeout: number;
  loginNotifications: boolean;
}

export const SettingsPage = () => {
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState<'general' | 'notifications' | 'appearance' | 'security' | 'data'>('general');
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [settings, setSettings] = useState<SettingsData>({
    theme: 'system',
    language: 'fr',
    timezone: 'Africa/Lome',
    emailNotifications: true,
    pushNotifications: true,
    smsNotifications: false,
    marketingEmails: false,
    compactMode: false,
    showAnimations: true,
    defaultView: 'dashboard',
    twoFactorAuth: false,
    sessionTimeout: 30,
    loginNotifications: true,
  });

  const role = user?.role as Role;

  const getRoleSpecificTabs = () => {
    const baseTabs = [
      { id: 'general', label: 'Général', icon: <Settings size={16} /> },
      { id: 'notifications', label: 'Notifications', icon: <Bell size={16} /> },
      { id: 'appearance', label: 'Apparence', icon: <Palette size={16} /> },
      { id: 'security', label: 'Sécurité', icon: <Lock size={16} /> },
    ];

    if ([Role.MANAGER, Role.DIRECTION].includes(role)) {
      return [
        ...baseTabs,
        { id: 'data', label: 'Données', icon: <Database size={16} /> },
      ];
    }

    return baseTabs;
  };

  const tabs = getRoleSpecificTabs();

  const handleSave = async () => {
    setIsLoading(true);
    setErrorMessage('');
    setSuccessMessage('');
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setSuccessMessage('Paramètres sauvegardés avec succès !');
    } catch (error) {
      setErrorMessage('Erreur lors de la sauvegarde');
    } finally {
      setIsLoading(false);
    }
  };

  const renderGeneralTab = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 20,  }}>
      <div>
        <h3 style={{
          fontSize: 14,
          fontWeight: 600,
          color: "var(--text-1)",
          margin: "0 0 4px",
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}>
          <Globe size={18} style={{ color: "var(--brand)" }} />
          Langue et région
        </h3>
        <p style={{
          fontSize: 12,
          color: "var(--text-3)",
          margin: "0 0 12px",
        }}>
          Configurez vos préférences linguistiques et régionales
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div>
            <label style={{
              display: "block",
              fontSize: 12,
              fontWeight: 500,
              color: "var(--text-3)",
              marginBottom: 4,
            }}>
              Langue
            </label>
            <select
              value={settings.language}
              onChange={(e) => setSettings({ ...settings, language: e.target.value as 'fr' | 'en' })}
              style={{
                width: "100%",
                padding: "8px 12px",
                borderRadius: "var(--radius-sm)",
                border: "1px solid var(--border)",
                background: "var(--surface-2)",
                color: "var(--text-1)",
                fontSize: 13,
              }}
            >
              <option value="fr">Français</option>
              <option value="en">English</option>
            </select>
          </div>

          <div>
            <label style={{
              display: "block",
              fontSize: 12,
              fontWeight: 500,
              color: "var(--text-3)",
              marginBottom: 4,
            }}>
              Fuseau horaire
            </label>
            <select
              value={settings.timezone}
              onChange={(e) => setSettings({ ...settings, timezone: e.target.value })}
              style={{
                width: "100%",
                padding: "8px 12px",
                borderRadius: "var(--radius-sm)",
                border: "1px solid var(--border)",
                background: "var(--surface-2)",
                color: "var(--text-1)",
                fontSize: 13,
              }}
            >
              <option value="Africa/Lome">Africa/Lomé (UTC+0)</option>
              <option value="Africa/Dakar">Africa/Dakar (UTC+0)</option>
              <option value="Africa/Abidjan">Africa/Abidjan (UTC+0)</option>
              <option value="Europe/Paris">Europe/Paris (UTC+1)</option>
            </select>
          </div>
        </div>
      </div>

      <div style={{ borderTop: "1px solid var(--border)", paddingTop: 20 }}>
        <h3 style={{
          fontSize: 14,
          fontWeight: 600,
          color: "var(--text-1)",
          margin: "0 0 4px",
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}>
          <Zap size={18} style={{ color: "var(--brand)" }} />
          Préférences
        </h3>
        <p style={{
          fontSize: 12,
          color: "var(--text-3)",
          margin: "0 0 12px",
        }}>
          Personnalisez votre expérience
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "8px 0",
            borderBottom: "1px solid var(--border)",
          }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-1)" }}>
                Vue par défaut
              </div>
              <div style={{ fontSize: 11, color: "var(--text-3)" }}>
                Page affichée à la connexion
              </div>
            </div>
            <select
              value={settings.defaultView}
              onChange={(e) => setSettings({ ...settings, defaultView: e.target.value as any })}
              style={{
                padding: "4px 12px",
                borderRadius: "var(--radius-sm)",
                border: "1px solid var(--border)",
                background: "var(--surface-2)",
                color: "var(--text-1)",
                fontSize: 12,
              }}
            >
              <option value="dashboard">Tableau de bord</option>
              <option value="list">Liste</option>
              <option value="calendar">Calendrier</option>
            </select>
          </div>

          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "8px 0",
          }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-1)" }}>
                Mode compact
              </div>
              <div style={{ fontSize: 11, color: "var(--text-3)" }}>
                Afficher plus d'informations sur l'écran
              </div>
            </div>
            <label style={{
              position: "relative",
              display: "inline-block",
              width: 48,
              height: 26,
              cursor: "pointer",
            }}>
              <input
                type="checkbox"
                checked={settings.compactMode}
                onChange={(e) => setSettings({ ...settings, compactMode: e.target.checked })}
                style={{ opacity: 0, width: 0, height: 0 }}
              />
              <span style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: settings.compactMode ? "var(--brand)" : "var(--border)",
                borderRadius: 26,
                transition: "0.3s",
              }}>
                <span style={{
                  position: "absolute",
                  height: 20,
                  width: 20,
                  left: settings.compactMode ? 25 : 3,
                  bottom: 3,
                  background: "white",
                  borderRadius: "50%",
                  transition: "0.3s",
                }} />
              </span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );

  const renderNotificationsTab = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div>
        <h3 style={{
          fontSize: 14,
          fontWeight: 600,
          color: "var(--text-1)",
          margin: "0 0 4px",
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}>
          <Bell size={18} style={{ color: "var(--brand)" }} />
          Préférences de notifications
        </h3>
        <p style={{
          fontSize: 12,
          color: "var(--text-3)",
          margin: "0 0 16px",
        }}>
          Gérez comment et quand vous recevez des notifications
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "12px 0",
            borderBottom: "1px solid var(--border)",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Mail size={18} style={{ color: "var(--text-2)" }} />
              <div>
                <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-1)" }}>
                  Notifications par email
                </div>
                <div style={{ fontSize: 11, color: "var(--text-3)" }}>
                  Recevez les notifications importantes par email
                </div>
              </div>
            </div>
            <label style={{
              position: "relative",
              display: "inline-block",
              width: 48,
              height: 26,
              cursor: "pointer",
            }}>
              <input
                type="checkbox"
                checked={settings.emailNotifications}
                onChange={(e) => setSettings({ ...settings, emailNotifications: e.target.checked })}
                style={{ opacity: 0, width: 0, height: 0 }}
              />
              <span style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: settings.emailNotifications ? "var(--brand)" : "var(--border)",
                borderRadius: 26,
                transition: "0.3s",
              }}>
                <span style={{
                  position: "absolute",
                  height: 20,
                  width: 20,
                  left: settings.emailNotifications ? 25 : 3,
                  bottom: 3,
                  background: "white",
                  borderRadius: "50%",
                  transition: "0.3s",
                }} />
              </span>
            </label>
          </div>

          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "12px 0",
            borderBottom: "1px solid var(--border)",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Smartphone size={18} style={{ color: "var(--text-2)" }} />
              <div>
                <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-1)" }}>
                  Notifications push
                </div>
                <div style={{ fontSize: 11, color: "var(--text-3)" }}>
                  Recevez des notifications sur votre mobile
                </div>
              </div>
            </div>
            <label style={{
              position: "relative",
              display: "inline-block",
              width: 48,
              height: 26,
              cursor: "pointer",
            }}>
              <input
                type="checkbox"
                checked={settings.pushNotifications}
                onChange={(e) => setSettings({ ...settings, pushNotifications: e.target.checked })}
                style={{ opacity: 0, width: 0, height: 0 }}
              />
              <span style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: settings.pushNotifications ? "var(--brand)" : "var(--border)",
                borderRadius: 26,
                transition: "0.3s",
              }}>
                <span style={{
                  position: "absolute",
                  height: 20,
                  width: 20,
                  left: settings.pushNotifications ? 25 : 3,
                  bottom: 3,
                  background: "white",
                  borderRadius: "50%",
                  transition: "0.3s",
                }} />
              </span>
            </label>
          </div>

          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "12px 0",
            borderBottom: "1px solid var(--border)",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <MessageSquare size={18} style={{ color: "var(--text-2)" }} />
              <div>
                <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-1)" }}>
                  Notifications SMS
                </div>
                <div style={{ fontSize: 11, color: "var(--text-3)" }}>
                  Recevez des SMS pour les alertes critiques
                </div>
              </div>
            </div>
            <label style={{
              position: "relative",
              display: "inline-block",
              width: 48,
              height: 26,
              cursor: "pointer",
            }}>
              <input
                type="checkbox"
                checked={settings.smsNotifications}
                onChange={(e) => setSettings({ ...settings, smsNotifications: e.target.checked })}
                style={{ opacity: 0, width: 0, height: 0 }}
              />
              <span style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: settings.smsNotifications ? "var(--brand)" : "var(--border)",
                borderRadius: 26,
                transition: "0.3s",
              }}>
                <span style={{
                  position: "absolute",
                  height: 20,
                  width: 20,
                  left: settings.smsNotifications ? 25 : 3,
                  bottom: 3,
                  background: "white",
                  borderRadius: "50%",
                  transition: "0.3s",
                }} />
              </span>
            </label>
          </div>

          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "12px 0",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Megaphone size={18} style={{ color: "var(--text-2)" }} />
              <div>
                <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-1)" }}>
                  Emails marketing
                </div>
                <div style={{ fontSize: 11, color: "var(--text-3)" }}>
                  Recevez nos offres et actualités
                </div>
              </div>
            </div>
            <label style={{
              position: "relative",
              display: "inline-block",
              width: 48,
              height: 26,
              cursor: "pointer",
            }}>
              <input
                type="checkbox"
                checked={settings.marketingEmails}
                onChange={(e) => setSettings({ ...settings, marketingEmails: e.target.checked })}
                style={{ opacity: 0, width: 0, height: 0 }}
              />
              <span style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: settings.marketingEmails ? "var(--brand)" : "var(--border)",
                borderRadius: 26,
                transition: "0.3s",
              }}>
                <span style={{
                  position: "absolute",
                  height: 20,
                  width: 20,
                  left: settings.marketingEmails ? 25 : 3,
                  bottom: 3,
                  background: "white",
                  borderRadius: "50%",
                  transition: "0.3s",
                }} />
              </span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );

  const renderAppearanceTab = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div>
        <h3 style={{
          fontSize: 14,
          fontWeight: 600,
          color: "var(--text-1)",
          margin: "0 0 4px",
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}>
          <Palette size={18} style={{ color: "var(--brand)" }} />
          Thème et apparence
        </h3>
        <p style={{
          fontSize: 12,
          color: "var(--text-3)",
          margin: "0 0 16px",
        }}>
          Personnalisez l'apparence de l'application
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 20 }}>
          {[
            { id: 'light', label: 'Clair', icon: <Sun size={24} />, bg: '#FFFFFF', text: '#1A1A1A' },
            { id: 'dark', label: 'Sombre', icon: <Moon size={24} />, bg: '#1A1A1A', text: '#FFFFFF' },
            { id: 'system', label: 'Système', icon: <Smartphone size={24} />, bg: '#6C6C6C', text: '#FFFFFF' },
          ].map((theme) => (
            <button
              key={theme.id}
              onClick={() => setSettings({ ...settings, theme: theme.id as any })}
              style={{
                padding: 16,
                borderRadius: "var(--radius-md)",
                border: `2px solid ${settings.theme === theme.id ? "var(--brand)" : "var(--border)"}`,
                background: "var(--surface)",
                cursor: "pointer",
                textAlign: "center",
                transition: "all 0.2s ease",
              }}
            >
              <div style={{
                width: 48,
                height: 48,
                margin: "0 auto 8px",
                borderRadius: "var(--radius-sm)",
                background: theme.bg,
                color: theme.text,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}>
                {theme.icon}
              </div>
              <div style={{
                fontSize: 12,
                fontWeight: 500,
                color: settings.theme === theme.id ? "var(--brand)" : "var(--text-2)",
              }}>
                {theme.label}
              </div>
            </button>
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "8px 0",
            borderBottom: "1px solid var(--border)",
          }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-1)" }}>
                Animations
              </div>
              <div style={{ fontSize: 11, color: "var(--text-3)" }}>
                Afficher les animations et transitions
              </div>
            </div>
            <label style={{
              position: "relative",
              display: "inline-block",
              width: 48,
              height: 26,
              cursor: "pointer",
            }}>
              <input
                type="checkbox"
                checked={settings.showAnimations}
                onChange={(e) => setSettings({ ...settings, showAnimations: e.target.checked })}
                style={{ opacity: 0, width: 0, height: 0 }}
              />
              <span style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: settings.showAnimations ? "var(--brand)" : "var(--border)",
                borderRadius: 26,
                transition: "0.3s",
              }}>
                <span style={{
                  position: "absolute",
                  height: 20,
                  width: 20,
                  left: settings.showAnimations ? 25 : 3,
                  bottom: 3,
                  background: "white",
                  borderRadius: "50%",
                  transition: "0.3s",
                }} />
              </span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSecurityTab = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div>
        <h3 style={{
          fontSize: 14,
          fontWeight: 600,
          color: "var(--text-1)",
          margin: "0 0 4px",
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}>
          <Lock size={18} style={{ color: "var(--brand)" }} />
          Sécurité et confidentialité
        </h3>
        <p style={{
          fontSize: 12,
          color: "var(--text-3)",
          margin: "0 0 16px",
        }}>
          Gérez vos paramètres de sécurité
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "12px 0",
            borderBottom: "1px solid var(--border)",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Shield size={18} style={{ color: "var(--text-2)" }} />
              <div>
                <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-1)" }}>
                  Authentification à deux facteurs
                </div>
                <div style={{ fontSize: 11, color: "var(--text-3)" }}>
                  Sécurisez votre compte avec une vérification en deux étapes
                </div>
              </div>
            </div>
            <label style={{
              position: "relative",
              display: "inline-block",
              width: 48,
              height: 26,
              cursor: "pointer",
            }}>
              <input
                type="checkbox"
                checked={settings.twoFactorAuth}
                onChange={(e) => setSettings({ ...settings, twoFactorAuth: e.target.checked })}
                style={{ opacity: 0, width: 0, height: 0 }}
              />
              <span style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: settings.twoFactorAuth ? "var(--brand)" : "var(--border)",
                borderRadius: 26,
                transition: "0.3s",
              }}>
                <span style={{
                  position: "absolute",
                  height: 20,
                  width: 20,
                  left: settings.twoFactorAuth ? 25 : 3,
                  bottom: 3,
                  background: "white",
                  borderRadius: "50%",
                  transition: "0.3s",
                }} />
              </span>
            </label>
          </div>

          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "12px 0",
            borderBottom: "1px solid var(--border)",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Clock size={18} style={{ color: "var(--text-2)" }} />
              <div>
                <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-1)" }}>
                  Durée de session
                </div>
                <div style={{ fontSize: 11, color: "var(--text-3)" }}>
                  Déconnexion automatique après inactivité
                </div>
              </div>
            </div>
            <select
              value={settings.sessionTimeout}
              onChange={(e) => setSettings({ ...settings, sessionTimeout: Number(e.target.value) })}
              style={{
                padding: "4px 12px",
                borderRadius: "var(--radius-sm)",
                border: "1px solid var(--border)",
                background: "var(--surface-2)",
                color: "var(--text-1)",
                fontSize: 12,
              }}
            >
              <option value={15}>15 minutes</option>
              <option value={30}>30 minutes</option>
              <option value={60}>1 heure</option>
              <option value={120}>2 heures</option>
            </select>
          </div>

          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "12px 0",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Eye size={18} style={{ color: "var(--text-2)" }} />
              <div>
                <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-1)" }}>
                  Notifications de connexion
                </div>
                <div style={{ fontSize: 11, color: "var(--text-3)" }}>
                  Soyez alerté lors d'une nouvelle connexion
                </div>
              </div>
            </div>
            <label style={{
              position: "relative",
              display: "inline-block",
              width: 48,
              height: 26,
              cursor: "pointer",
            }}>
              <input
                type="checkbox"
                checked={settings.loginNotifications}
                onChange={(e) => setSettings({ ...settings, loginNotifications: e.target.checked })}
                style={{ opacity: 0, width: 0, height: 0 }}
              />
              <span style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: settings.loginNotifications ? "var(--brand)" : "var(--border)",
                borderRadius: 26,
                transition: "0.3s",
              }}>
                <span style={{
                  position: "absolute",
                  height: 20,
                  width: 20,
                  left: settings.loginNotifications ? 25 : 3,
                  bottom: 3,
                  background: "white",
                  borderRadius: "50%",
                  transition: "0.3s",
                }} />
              </span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDataTab = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div>
        <h3 style={{
          fontSize: 14,
          fontWeight: 600,
          color: "var(--text-1)",
          margin: "0 0 4px",
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}>
          <Database size={18} style={{ color: "var(--brand)" }} />
          Gestion des données
        </h3>
        <p style={{
          fontSize: 12,
          color: "var(--text-3)",
          margin: "0 0 16px",
        }}>
          Gérez vos données et exportez-les
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "12px 0",
            borderBottom: "1px solid var(--border)",
          }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-1)" }}>
                Exporter les données
              </div>
              <div style={{ fontSize: 11, color: "var(--text-3)" }}>
                Exportez toutes vos données en format JSON
              </div>
            </div>
            <button style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "6px 16px",
              borderRadius: "var(--radius-sm)",
              border: "1px solid var(--border)",
              background: "var(--surface)",
              fontSize: 12,
              cursor: "pointer",
              color: "var(--text-2)",
            }}>
              <Download size={14} />
              Exporter
            </button>
          </div>

          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "12px 0",
            borderBottom: "1px solid var(--border)",
          }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-1)" }}>
                Importer des données
              </div>
              <div style={{ fontSize: 11, color: "var(--text-3)" }}>
                Importez des données depuis un fichier
              </div>
            </div>
            <button style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "6px 16px",
              borderRadius: "var(--radius-sm)",
              border: "1px solid var(--border)",
              background: "var(--surface)",
              fontSize: 12,
              cursor: "pointer",
              color: "var(--text-2)",
            }}>
              <Upload size={14} />
              Importer
            </button>
          </div>

          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "12px 0",
          }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 500, color: "#E74C3C" }}>
                Supprimer les données
              </div>
              <div style={{ fontSize: 11, color: "var(--text-3)" }}>
                Supprimez définitivement toutes vos données
              </div>
            </div>
            <button style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "6px 16px",
              borderRadius: "var(--radius-sm)",
              border: "1px solid #E74C3C",
              background: "transparent",
              fontSize: 12,
              cursor: "pointer",
              color: "#E74C3C",
            }}>
              <Trash2 size={14} />
              Supprimer
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto" }}>
      {/* Header */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        flexWrap: "wrap",
        gap: 16,
        marginBottom: 24,
        marginTop: 20,
      }}>
        <div>
          <h1 style={{
            fontSize: 24,
            fontWeight: 700,
            color: "var(--text-1)",
            margin: 0,
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}>
            <Settings size={24} style={{ color: "var(--brand)" }} />
            Paramètres
          </h1>
          <p style={{
            fontSize: 13,
            color: "var(--text-3)",
            margin: "4px 0 0",
          }}>
            Gérez vos préférences et configurations
          </p>
        </div>

        <button
          onClick={handleSave}
          disabled={isLoading}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "8px 20px",
            borderRadius: "var(--radius-md)",
            border: "none",
            background: "var(--brand)",
            color: "white",
            fontSize: 13,
            fontWeight: 600,
            cursor: isLoading ? "not-allowed" : "pointer",
            opacity: isLoading ? 0.7 : 1,
          }}
        >
          {isLoading ? (
            <>
              <div style={{
                width: 16,
                height: 16,
                border: "2px solid white",
                borderTopColor: "transparent",
                borderRadius: "50%",
                animation: "spin 0.8s linear infinite",
              }} />
              Sauvegarde...
            </>
          ) : (
            <>
              <Save size={16} />
              Enregistrer
            </>
          )}
        </button>
      </div>

      {/* Success/Error Messages */}
      {successMessage && (
        <div style={{
          padding: "12px 16px",
          borderRadius: "var(--radius-md)",
          background: "#2ECC7115",
          border: "1px solid #2ECC71",
          color: "#2ECC71",
          marginBottom: 20,
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}>
          <Check size={18} />
          {successMessage}
        </div>
      )}

      {errorMessage && (
        <div style={{
          padding: "12px 16px",
          borderRadius: "var(--radius-md)",
          background: "#E74C3C15",
          border: "1px solid #E74C3C",
          color: "#E74C3C",
          marginBottom: 20,
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}>
          <AlertCircle size={18} />
          {errorMessage}
        </div>
      )}

      <div style={{
        display: "grid",
        gridTemplateColumns: "240px 1fr",
        gap: 24,
      }}>
        {/* Sidebar */}
        <div style={{
          background: "var(--surface)",
          borderRadius: "var(--radius-md)",
          border: "1px solid var(--border)",
          padding: 8,
          alignSelf: "flex-start",
        }}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                width: "100%",
                padding: "10px 14px",
                borderRadius: "var(--radius-sm)",
                border: "none",
                background: activeTab === tab.id ? "var(--brand-light)" : "transparent",
                color: activeTab === tab.id ? "var(--brand)" : "var(--text-2)",
                fontSize: 13,
                fontWeight: activeTab === tab.id ? 600 : 500,
                cursor: "pointer",
                transition: "all 0.2s ease",
                textAlign: "left",
              }}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div style={{
          background: "var(--surface)",
          borderRadius: "var(--radius-md)",
          border: "1px solid var(--border)",
          padding: 24,
        }}>
          {activeTab === 'general' && renderGeneralTab()}
          {activeTab === 'notifications' && renderNotificationsTab()}
          {activeTab === 'appearance' && renderAppearanceTab()}
          {activeTab === 'security' && renderSecurityTab()}
          {activeTab === 'data' && renderDataTab()}
        </div>
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};