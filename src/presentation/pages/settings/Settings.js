import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
// src/presentation/pages/settings/SettingsPage.tsx
import { useState } from "react";
import { Settings, Bell, Lock, Palette, Globe, Moon, Sun, Smartphone, Mail, MessageSquare, Shield, Eye, Save, Check, AlertCircle, Database, Download, Upload, Trash2, Clock, Megaphone, Zap, } from "lucide-react";
import { useAuthStore } from "@/presentation/stores/authStore";
import { Role } from "@/core/constants/roles";
export const SettingsPage = () => {
    const { user } = useAuthStore();
    const [activeTab, setActiveTab] = useState('general');
    const [isLoading, setIsLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [settings, setSettings] = useState({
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
    const role = user?.role;
    const getRoleSpecificTabs = () => {
        const baseTabs = [
            { id: 'general', label: 'Général', icon: _jsx(Settings, { size: 16 }) },
            { id: 'notifications', label: 'Notifications', icon: _jsx(Bell, { size: 16 }) },
            { id: 'appearance', label: 'Apparence', icon: _jsx(Palette, { size: 16 }) },
            { id: 'security', label: 'Sécurité', icon: _jsx(Lock, { size: 16 }) },
        ];
        if ([Role.MANAGER, Role.DIRECTION].includes(role)) {
            return [
                ...baseTabs,
                { id: 'data', label: 'Données', icon: _jsx(Database, { size: 16 }) },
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
        }
        catch (error) {
            setErrorMessage('Erreur lors de la sauvegarde');
        }
        finally {
            setIsLoading(false);
        }
    };
    const renderGeneralTab = () => (_jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 20, }, children: [_jsxs("div", { children: [_jsxs("h3", { style: {
                            fontSize: 14,
                            fontWeight: 600,
                            color: "var(--text-1)",
                            margin: "0 0 4px",
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                        }, children: [_jsx(Globe, { size: 18, style: { color: "var(--brand)" } }), "Langue et r\u00E9gion"] }), _jsx("p", { style: {
                            fontSize: 12,
                            color: "var(--text-3)",
                            margin: "0 0 12px",
                        }, children: "Configurez vos pr\u00E9f\u00E9rences linguistiques et r\u00E9gionales" }), _jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }, children: [_jsxs("div", { children: [_jsx("label", { style: {
                                            display: "block",
                                            fontSize: 12,
                                            fontWeight: 500,
                                            color: "var(--text-3)",
                                            marginBottom: 4,
                                        }, children: "Langue" }), _jsxs("select", { value: settings.language, onChange: (e) => setSettings({ ...settings, language: e.target.value }), style: {
                                            width: "100%",
                                            padding: "8px 12px",
                                            borderRadius: "var(--radius-sm)",
                                            border: "1px solid var(--border)",
                                            background: "var(--surface-2)",
                                            color: "var(--text-1)",
                                            fontSize: 13,
                                        }, children: [_jsx("option", { value: "fr", children: "Fran\u00E7ais" }), _jsx("option", { value: "en", children: "English" })] })] }), _jsxs("div", { children: [_jsx("label", { style: {
                                            display: "block",
                                            fontSize: 12,
                                            fontWeight: 500,
                                            color: "var(--text-3)",
                                            marginBottom: 4,
                                        }, children: "Fuseau horaire" }), _jsxs("select", { value: settings.timezone, onChange: (e) => setSettings({ ...settings, timezone: e.target.value }), style: {
                                            width: "100%",
                                            padding: "8px 12px",
                                            borderRadius: "var(--radius-sm)",
                                            border: "1px solid var(--border)",
                                            background: "var(--surface-2)",
                                            color: "var(--text-1)",
                                            fontSize: 13,
                                        }, children: [_jsx("option", { value: "Africa/Lome", children: "Africa/Lom\u00E9 (UTC+0)" }), _jsx("option", { value: "Africa/Dakar", children: "Africa/Dakar (UTC+0)" }), _jsx("option", { value: "Africa/Abidjan", children: "Africa/Abidjan (UTC+0)" }), _jsx("option", { value: "Europe/Paris", children: "Europe/Paris (UTC+1)" })] })] })] })] }), _jsxs("div", { style: { borderTop: "1px solid var(--border)", paddingTop: 20 }, children: [_jsxs("h3", { style: {
                            fontSize: 14,
                            fontWeight: 600,
                            color: "var(--text-1)",
                            margin: "0 0 4px",
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                        }, children: [_jsx(Zap, { size: 18, style: { color: "var(--brand)" } }), "Pr\u00E9f\u00E9rences"] }), _jsx("p", { style: {
                            fontSize: 12,
                            color: "var(--text-3)",
                            margin: "0 0 12px",
                        }, children: "Personnalisez votre exp\u00E9rience" }), _jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 12 }, children: [_jsxs("div", { style: {
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    padding: "8px 0",
                                    borderBottom: "1px solid var(--border)",
                                }, children: [_jsxs("div", { children: [_jsx("div", { style: { fontSize: 13, fontWeight: 500, color: "var(--text-1)" }, children: "Vue par d\u00E9faut" }), _jsx("div", { style: { fontSize: 11, color: "var(--text-3)" }, children: "Page affich\u00E9e \u00E0 la connexion" })] }), _jsxs("select", { value: settings.defaultView, onChange: (e) => setSettings({ ...settings, defaultView: e.target.value }), style: {
                                            padding: "4px 12px",
                                            borderRadius: "var(--radius-sm)",
                                            border: "1px solid var(--border)",
                                            background: "var(--surface-2)",
                                            color: "var(--text-1)",
                                            fontSize: 12,
                                        }, children: [_jsx("option", { value: "dashboard", children: "Tableau de bord" }), _jsx("option", { value: "list", children: "Liste" }), _jsx("option", { value: "calendar", children: "Calendrier" })] })] }), _jsxs("div", { style: {
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    padding: "8px 0",
                                }, children: [_jsxs("div", { children: [_jsx("div", { style: { fontSize: 13, fontWeight: 500, color: "var(--text-1)" }, children: "Mode compact" }), _jsx("div", { style: { fontSize: 11, color: "var(--text-3)" }, children: "Afficher plus d'informations sur l'\u00E9cran" })] }), _jsxs("label", { style: {
                                            position: "relative",
                                            display: "inline-block",
                                            width: 48,
                                            height: 26,
                                            cursor: "pointer",
                                        }, children: [_jsx("input", { type: "checkbox", checked: settings.compactMode, onChange: (e) => setSettings({ ...settings, compactMode: e.target.checked }), style: { opacity: 0, width: 0, height: 0 } }), _jsx("span", { style: {
                                                    position: "absolute",
                                                    top: 0,
                                                    left: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    background: settings.compactMode ? "var(--brand)" : "var(--border)",
                                                    borderRadius: 26,
                                                    transition: "0.3s",
                                                }, children: _jsx("span", { style: {
                                                        position: "absolute",
                                                        height: 20,
                                                        width: 20,
                                                        left: settings.compactMode ? 25 : 3,
                                                        bottom: 3,
                                                        background: "white",
                                                        borderRadius: "50%",
                                                        transition: "0.3s",
                                                    } }) })] })] })] })] })] }));
    const renderNotificationsTab = () => (_jsx("div", { style: { display: "flex", flexDirection: "column", gap: 20 }, children: _jsxs("div", { children: [_jsxs("h3", { style: {
                        fontSize: 14,
                        fontWeight: 600,
                        color: "var(--text-1)",
                        margin: "0 0 4px",
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                    }, children: [_jsx(Bell, { size: 18, style: { color: "var(--brand)" } }), "Pr\u00E9f\u00E9rences de notifications"] }), _jsx("p", { style: {
                        fontSize: 12,
                        color: "var(--text-3)",
                        margin: "0 0 16px",
                    }, children: "G\u00E9rez comment et quand vous recevez des notifications" }), _jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 12 }, children: [_jsxs("div", { style: {
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                padding: "12px 0",
                                borderBottom: "1px solid var(--border)",
                            }, children: [_jsxs("div", { style: { display: "flex", alignItems: "center", gap: 12 }, children: [_jsx(Mail, { size: 18, style: { color: "var(--text-2)" } }), _jsxs("div", { children: [_jsx("div", { style: { fontSize: 13, fontWeight: 500, color: "var(--text-1)" }, children: "Notifications par email" }), _jsx("div", { style: { fontSize: 11, color: "var(--text-3)" }, children: "Recevez les notifications importantes par email" })] })] }), _jsxs("label", { style: {
                                        position: "relative",
                                        display: "inline-block",
                                        width: 48,
                                        height: 26,
                                        cursor: "pointer",
                                    }, children: [_jsx("input", { type: "checkbox", checked: settings.emailNotifications, onChange: (e) => setSettings({ ...settings, emailNotifications: e.target.checked }), style: { opacity: 0, width: 0, height: 0 } }), _jsx("span", { style: {
                                                position: "absolute",
                                                top: 0,
                                                left: 0,
                                                right: 0,
                                                bottom: 0,
                                                background: settings.emailNotifications ? "var(--brand)" : "var(--border)",
                                                borderRadius: 26,
                                                transition: "0.3s",
                                            }, children: _jsx("span", { style: {
                                                    position: "absolute",
                                                    height: 20,
                                                    width: 20,
                                                    left: settings.emailNotifications ? 25 : 3,
                                                    bottom: 3,
                                                    background: "white",
                                                    borderRadius: "50%",
                                                    transition: "0.3s",
                                                } }) })] })] }), _jsxs("div", { style: {
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                padding: "12px 0",
                                borderBottom: "1px solid var(--border)",
                            }, children: [_jsxs("div", { style: { display: "flex", alignItems: "center", gap: 12 }, children: [_jsx(Smartphone, { size: 18, style: { color: "var(--text-2)" } }), _jsxs("div", { children: [_jsx("div", { style: { fontSize: 13, fontWeight: 500, color: "var(--text-1)" }, children: "Notifications push" }), _jsx("div", { style: { fontSize: 11, color: "var(--text-3)" }, children: "Recevez des notifications sur votre mobile" })] })] }), _jsxs("label", { style: {
                                        position: "relative",
                                        display: "inline-block",
                                        width: 48,
                                        height: 26,
                                        cursor: "pointer",
                                    }, children: [_jsx("input", { type: "checkbox", checked: settings.pushNotifications, onChange: (e) => setSettings({ ...settings, pushNotifications: e.target.checked }), style: { opacity: 0, width: 0, height: 0 } }), _jsx("span", { style: {
                                                position: "absolute",
                                                top: 0,
                                                left: 0,
                                                right: 0,
                                                bottom: 0,
                                                background: settings.pushNotifications ? "var(--brand)" : "var(--border)",
                                                borderRadius: 26,
                                                transition: "0.3s",
                                            }, children: _jsx("span", { style: {
                                                    position: "absolute",
                                                    height: 20,
                                                    width: 20,
                                                    left: settings.pushNotifications ? 25 : 3,
                                                    bottom: 3,
                                                    background: "white",
                                                    borderRadius: "50%",
                                                    transition: "0.3s",
                                                } }) })] })] }), _jsxs("div", { style: {
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                padding: "12px 0",
                                borderBottom: "1px solid var(--border)",
                            }, children: [_jsxs("div", { style: { display: "flex", alignItems: "center", gap: 12 }, children: [_jsx(MessageSquare, { size: 18, style: { color: "var(--text-2)" } }), _jsxs("div", { children: [_jsx("div", { style: { fontSize: 13, fontWeight: 500, color: "var(--text-1)" }, children: "Notifications SMS" }), _jsx("div", { style: { fontSize: 11, color: "var(--text-3)" }, children: "Recevez des SMS pour les alertes critiques" })] })] }), _jsxs("label", { style: {
                                        position: "relative",
                                        display: "inline-block",
                                        width: 48,
                                        height: 26,
                                        cursor: "pointer",
                                    }, children: [_jsx("input", { type: "checkbox", checked: settings.smsNotifications, onChange: (e) => setSettings({ ...settings, smsNotifications: e.target.checked }), style: { opacity: 0, width: 0, height: 0 } }), _jsx("span", { style: {
                                                position: "absolute",
                                                top: 0,
                                                left: 0,
                                                right: 0,
                                                bottom: 0,
                                                background: settings.smsNotifications ? "var(--brand)" : "var(--border)",
                                                borderRadius: 26,
                                                transition: "0.3s",
                                            }, children: _jsx("span", { style: {
                                                    position: "absolute",
                                                    height: 20,
                                                    width: 20,
                                                    left: settings.smsNotifications ? 25 : 3,
                                                    bottom: 3,
                                                    background: "white",
                                                    borderRadius: "50%",
                                                    transition: "0.3s",
                                                } }) })] })] }), _jsxs("div", { style: {
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                padding: "12px 0",
                            }, children: [_jsxs("div", { style: { display: "flex", alignItems: "center", gap: 12 }, children: [_jsx(Megaphone, { size: 18, style: { color: "var(--text-2)" } }), _jsxs("div", { children: [_jsx("div", { style: { fontSize: 13, fontWeight: 500, color: "var(--text-1)" }, children: "Emails marketing" }), _jsx("div", { style: { fontSize: 11, color: "var(--text-3)" }, children: "Recevez nos offres et actualit\u00E9s" })] })] }), _jsxs("label", { style: {
                                        position: "relative",
                                        display: "inline-block",
                                        width: 48,
                                        height: 26,
                                        cursor: "pointer",
                                    }, children: [_jsx("input", { type: "checkbox", checked: settings.marketingEmails, onChange: (e) => setSettings({ ...settings, marketingEmails: e.target.checked }), style: { opacity: 0, width: 0, height: 0 } }), _jsx("span", { style: {
                                                position: "absolute",
                                                top: 0,
                                                left: 0,
                                                right: 0,
                                                bottom: 0,
                                                background: settings.marketingEmails ? "var(--brand)" : "var(--border)",
                                                borderRadius: 26,
                                                transition: "0.3s",
                                            }, children: _jsx("span", { style: {
                                                    position: "absolute",
                                                    height: 20,
                                                    width: 20,
                                                    left: settings.marketingEmails ? 25 : 3,
                                                    bottom: 3,
                                                    background: "white",
                                                    borderRadius: "50%",
                                                    transition: "0.3s",
                                                } }) })] })] })] })] }) }));
    const renderAppearanceTab = () => (_jsx("div", { style: { display: "flex", flexDirection: "column", gap: 20 }, children: _jsxs("div", { children: [_jsxs("h3", { style: {
                        fontSize: 14,
                        fontWeight: 600,
                        color: "var(--text-1)",
                        margin: "0 0 4px",
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                    }, children: [_jsx(Palette, { size: 18, style: { color: "var(--brand)" } }), "Th\u00E8me et apparence"] }), _jsx("p", { style: {
                        fontSize: 12,
                        color: "var(--text-3)",
                        margin: "0 0 16px",
                    }, children: "Personnalisez l'apparence de l'application" }), _jsx("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 20 }, children: [
                        { id: 'light', label: 'Clair', icon: _jsx(Sun, { size: 24 }), bg: '#FFFFFF', text: '#1A1A1A' },
                        { id: 'dark', label: 'Sombre', icon: _jsx(Moon, { size: 24 }), bg: '#1A1A1A', text: '#FFFFFF' },
                        { id: 'system', label: 'Système', icon: _jsx(Smartphone, { size: 24 }), bg: '#6C6C6C', text: '#FFFFFF' },
                    ].map((theme) => (_jsxs("button", { onClick: () => setSettings({ ...settings, theme: theme.id }), style: {
                            padding: 16,
                            borderRadius: "var(--radius-md)",
                            border: `2px solid ${settings.theme === theme.id ? "var(--brand)" : "var(--border)"}`,
                            background: "var(--surface)",
                            cursor: "pointer",
                            textAlign: "center",
                            transition: "all 0.2s ease",
                        }, children: [_jsx("div", { style: {
                                    width: 48,
                                    height: 48,
                                    margin: "0 auto 8px",
                                    borderRadius: "var(--radius-sm)",
                                    background: theme.bg,
                                    color: theme.text,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                }, children: theme.icon }), _jsx("div", { style: {
                                    fontSize: 12,
                                    fontWeight: 500,
                                    color: settings.theme === theme.id ? "var(--brand)" : "var(--text-2)",
                                }, children: theme.label })] }, theme.id))) }), _jsx("div", { style: { display: "flex", flexDirection: "column", gap: 12 }, children: _jsxs("div", { style: {
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            padding: "8px 0",
                            borderBottom: "1px solid var(--border)",
                        }, children: [_jsxs("div", { children: [_jsx("div", { style: { fontSize: 13, fontWeight: 500, color: "var(--text-1)" }, children: "Animations" }), _jsx("div", { style: { fontSize: 11, color: "var(--text-3)" }, children: "Afficher les animations et transitions" })] }), _jsxs("label", { style: {
                                    position: "relative",
                                    display: "inline-block",
                                    width: 48,
                                    height: 26,
                                    cursor: "pointer",
                                }, children: [_jsx("input", { type: "checkbox", checked: settings.showAnimations, onChange: (e) => setSettings({ ...settings, showAnimations: e.target.checked }), style: { opacity: 0, width: 0, height: 0 } }), _jsx("span", { style: {
                                            position: "absolute",
                                            top: 0,
                                            left: 0,
                                            right: 0,
                                            bottom: 0,
                                            background: settings.showAnimations ? "var(--brand)" : "var(--border)",
                                            borderRadius: 26,
                                            transition: "0.3s",
                                        }, children: _jsx("span", { style: {
                                                position: "absolute",
                                                height: 20,
                                                width: 20,
                                                left: settings.showAnimations ? 25 : 3,
                                                bottom: 3,
                                                background: "white",
                                                borderRadius: "50%",
                                                transition: "0.3s",
                                            } }) })] })] }) })] }) }));
    const renderSecurityTab = () => (_jsx("div", { style: { display: "flex", flexDirection: "column", gap: 20 }, children: _jsxs("div", { children: [_jsxs("h3", { style: {
                        fontSize: 14,
                        fontWeight: 600,
                        color: "var(--text-1)",
                        margin: "0 0 4px",
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                    }, children: [_jsx(Lock, { size: 18, style: { color: "var(--brand)" } }), "S\u00E9curit\u00E9 et confidentialit\u00E9"] }), _jsx("p", { style: {
                        fontSize: 12,
                        color: "var(--text-3)",
                        margin: "0 0 16px",
                    }, children: "G\u00E9rez vos param\u00E8tres de s\u00E9curit\u00E9" }), _jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 12 }, children: [_jsxs("div", { style: {
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                padding: "12px 0",
                                borderBottom: "1px solid var(--border)",
                            }, children: [_jsxs("div", { style: { display: "flex", alignItems: "center", gap: 12 }, children: [_jsx(Shield, { size: 18, style: { color: "var(--text-2)" } }), _jsxs("div", { children: [_jsx("div", { style: { fontSize: 13, fontWeight: 500, color: "var(--text-1)" }, children: "Authentification \u00E0 deux facteurs" }), _jsx("div", { style: { fontSize: 11, color: "var(--text-3)" }, children: "S\u00E9curisez votre compte avec une v\u00E9rification en deux \u00E9tapes" })] })] }), _jsxs("label", { style: {
                                        position: "relative",
                                        display: "inline-block",
                                        width: 48,
                                        height: 26,
                                        cursor: "pointer",
                                    }, children: [_jsx("input", { type: "checkbox", checked: settings.twoFactorAuth, onChange: (e) => setSettings({ ...settings, twoFactorAuth: e.target.checked }), style: { opacity: 0, width: 0, height: 0 } }), _jsx("span", { style: {
                                                position: "absolute",
                                                top: 0,
                                                left: 0,
                                                right: 0,
                                                bottom: 0,
                                                background: settings.twoFactorAuth ? "var(--brand)" : "var(--border)",
                                                borderRadius: 26,
                                                transition: "0.3s",
                                            }, children: _jsx("span", { style: {
                                                    position: "absolute",
                                                    height: 20,
                                                    width: 20,
                                                    left: settings.twoFactorAuth ? 25 : 3,
                                                    bottom: 3,
                                                    background: "white",
                                                    borderRadius: "50%",
                                                    transition: "0.3s",
                                                } }) })] })] }), _jsxs("div", { style: {
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                padding: "12px 0",
                                borderBottom: "1px solid var(--border)",
                            }, children: [_jsxs("div", { style: { display: "flex", alignItems: "center", gap: 12 }, children: [_jsx(Clock, { size: 18, style: { color: "var(--text-2)" } }), _jsxs("div", { children: [_jsx("div", { style: { fontSize: 13, fontWeight: 500, color: "var(--text-1)" }, children: "Dur\u00E9e de session" }), _jsx("div", { style: { fontSize: 11, color: "var(--text-3)" }, children: "D\u00E9connexion automatique apr\u00E8s inactivit\u00E9" })] })] }), _jsxs("select", { value: settings.sessionTimeout, onChange: (e) => setSettings({ ...settings, sessionTimeout: Number(e.target.value) }), style: {
                                        padding: "4px 12px",
                                        borderRadius: "var(--radius-sm)",
                                        border: "1px solid var(--border)",
                                        background: "var(--surface-2)",
                                        color: "var(--text-1)",
                                        fontSize: 12,
                                    }, children: [_jsx("option", { value: 15, children: "15 minutes" }), _jsx("option", { value: 30, children: "30 minutes" }), _jsx("option", { value: 60, children: "1 heure" }), _jsx("option", { value: 120, children: "2 heures" })] })] }), _jsxs("div", { style: {
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                padding: "12px 0",
                            }, children: [_jsxs("div", { style: { display: "flex", alignItems: "center", gap: 12 }, children: [_jsx(Eye, { size: 18, style: { color: "var(--text-2)" } }), _jsxs("div", { children: [_jsx("div", { style: { fontSize: 13, fontWeight: 500, color: "var(--text-1)" }, children: "Notifications de connexion" }), _jsx("div", { style: { fontSize: 11, color: "var(--text-3)" }, children: "Soyez alert\u00E9 lors d'une nouvelle connexion" })] })] }), _jsxs("label", { style: {
                                        position: "relative",
                                        display: "inline-block",
                                        width: 48,
                                        height: 26,
                                        cursor: "pointer",
                                    }, children: [_jsx("input", { type: "checkbox", checked: settings.loginNotifications, onChange: (e) => setSettings({ ...settings, loginNotifications: e.target.checked }), style: { opacity: 0, width: 0, height: 0 } }), _jsx("span", { style: {
                                                position: "absolute",
                                                top: 0,
                                                left: 0,
                                                right: 0,
                                                bottom: 0,
                                                background: settings.loginNotifications ? "var(--brand)" : "var(--border)",
                                                borderRadius: 26,
                                                transition: "0.3s",
                                            }, children: _jsx("span", { style: {
                                                    position: "absolute",
                                                    height: 20,
                                                    width: 20,
                                                    left: settings.loginNotifications ? 25 : 3,
                                                    bottom: 3,
                                                    background: "white",
                                                    borderRadius: "50%",
                                                    transition: "0.3s",
                                                } }) })] })] })] })] }) }));
    const renderDataTab = () => (_jsx("div", { style: { display: "flex", flexDirection: "column", gap: 20 }, children: _jsxs("div", { children: [_jsxs("h3", { style: {
                        fontSize: 14,
                        fontWeight: 600,
                        color: "var(--text-1)",
                        margin: "0 0 4px",
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                    }, children: [_jsx(Database, { size: 18, style: { color: "var(--brand)" } }), "Gestion des donn\u00E9es"] }), _jsx("p", { style: {
                        fontSize: 12,
                        color: "var(--text-3)",
                        margin: "0 0 16px",
                    }, children: "G\u00E9rez vos donn\u00E9es et exportez-les" }), _jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 12 }, children: [_jsxs("div", { style: {
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                padding: "12px 0",
                                borderBottom: "1px solid var(--border)",
                            }, children: [_jsxs("div", { children: [_jsx("div", { style: { fontSize: 13, fontWeight: 500, color: "var(--text-1)" }, children: "Exporter les donn\u00E9es" }), _jsx("div", { style: { fontSize: 11, color: "var(--text-3)" }, children: "Exportez toutes vos donn\u00E9es en format JSON" })] }), _jsxs("button", { style: {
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
                                    }, children: [_jsx(Download, { size: 14 }), "Exporter"] })] }), _jsxs("div", { style: {
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                padding: "12px 0",
                                borderBottom: "1px solid var(--border)",
                            }, children: [_jsxs("div", { children: [_jsx("div", { style: { fontSize: 13, fontWeight: 500, color: "var(--text-1)" }, children: "Importer des donn\u00E9es" }), _jsx("div", { style: { fontSize: 11, color: "var(--text-3)" }, children: "Importez des donn\u00E9es depuis un fichier" })] }), _jsxs("button", { style: {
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
                                    }, children: [_jsx(Upload, { size: 14 }), "Importer"] })] }), _jsxs("div", { style: {
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                padding: "12px 0",
                            }, children: [_jsxs("div", { children: [_jsx("div", { style: { fontSize: 13, fontWeight: 500, color: "#E74C3C" }, children: "Supprimer les donn\u00E9es" }), _jsx("div", { style: { fontSize: 11, color: "var(--text-3)" }, children: "Supprimez d\u00E9finitivement toutes vos donn\u00E9es" })] }), _jsxs("button", { style: {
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
                                    }, children: [_jsx(Trash2, { size: 14 }), "Supprimer"] })] })] })] }) }));
    return (_jsxs("div", { style: { maxWidth: 1200, margin: "0 auto" }, children: [_jsxs("div", { style: {
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    flexWrap: "wrap",
                    gap: 16,
                    marginBottom: 24,
                    marginTop: 20,
                }, children: [_jsxs("div", { children: [_jsxs("h1", { style: {
                                    fontSize: 24,
                                    fontWeight: 700,
                                    color: "var(--text-1)",
                                    margin: 0,
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 8,
                                }, children: [_jsx(Settings, { size: 24, style: { color: "var(--brand)" } }), "Param\u00E8tres"] }), _jsx("p", { style: {
                                    fontSize: 13,
                                    color: "var(--text-3)",
                                    margin: "4px 0 0",
                                }, children: "G\u00E9rez vos pr\u00E9f\u00E9rences et configurations" })] }), _jsx("button", { onClick: handleSave, disabled: isLoading, style: {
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
                        }, children: isLoading ? (_jsxs(_Fragment, { children: [_jsx("div", { style: {
                                        width: 16,
                                        height: 16,
                                        border: "2px solid white",
                                        borderTopColor: "transparent",
                                        borderRadius: "50%",
                                        animation: "spin 0.8s linear infinite",
                                    } }), "Sauvegarde..."] })) : (_jsxs(_Fragment, { children: [_jsx(Save, { size: 16 }), "Enregistrer"] })) })] }), successMessage && (_jsxs("div", { style: {
                    padding: "12px 16px",
                    borderRadius: "var(--radius-md)",
                    background: "#2ECC7115",
                    border: "1px solid #2ECC71",
                    color: "#2ECC71",
                    marginBottom: 20,
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                }, children: [_jsx(Check, { size: 18 }), successMessage] })), errorMessage && (_jsxs("div", { style: {
                    padding: "12px 16px",
                    borderRadius: "var(--radius-md)",
                    background: "#E74C3C15",
                    border: "1px solid #E74C3C",
                    color: "#E74C3C",
                    marginBottom: 20,
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                }, children: [_jsx(AlertCircle, { size: 18 }), errorMessage] })), _jsxs("div", { style: {
                    display: "grid",
                    gridTemplateColumns: "240px 1fr",
                    gap: 24,
                }, children: [_jsx("div", { style: {
                            background: "var(--surface)",
                            borderRadius: "var(--radius-md)",
                            border: "1px solid var(--border)",
                            padding: 8,
                            alignSelf: "flex-start",
                        }, children: tabs.map((tab) => (_jsxs("button", { onClick: () => setActiveTab(tab.id), style: {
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
                            }, children: [tab.icon, tab.label] }, tab.id))) }), _jsxs("div", { style: {
                            background: "var(--surface)",
                            borderRadius: "var(--radius-md)",
                            border: "1px solid var(--border)",
                            padding: 24,
                        }, children: [activeTab === 'general' && renderGeneralTab(), activeTab === 'notifications' && renderNotificationsTab(), activeTab === 'appearance' && renderAppearanceTab(), activeTab === 'security' && renderSecurityTab(), activeTab === 'data' && renderDataTab()] })] }), _jsx("style", { children: `
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      ` })] }));
};
