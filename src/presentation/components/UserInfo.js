import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export const UserInfo = ({ user, role, variant = 'header', size = 'md' }) => {
    const getInitials = () => {
        if (user?.nom) {
            const parts = user.nom.split(' ');
            return parts.map((n) => n[0]).join('').toUpperCase().slice(0, 2);
        }
        if (user?.email)
            return user.email.substring(0, 2).toUpperCase();
        return 'AD';
    };
    const getDisplayName = () => {
        if (user?.prenom && user?.nom)
            return `${user.prenom} ${user.nom}`;
        if (user?.nom)
            return user.nom;
        if (user?.email) {
            const name = user.email.split('@')[0];
            return name.length > 16 ? name.substring(0, 13) + '…' : name;
        }
        return 'Admin';
    };
    const getSize = () => {
        switch (size) {
            case 'sm': return 32;
            case 'lg': return 48;
            default: return 40;
        }
    };
    const getFontSize = () => {
        switch (size) {
            case 'sm': return 12;
            case 'lg': return 16;
            default: return 14;
        }
    };
    const avatarSize = getSize();
    const fontSize = getFontSize();
    if (variant === 'header') {
        return (_jsxs("div", { style: { display: 'flex', alignItems: 'center', gap: 8 }, children: [_jsx("div", { style: {
                        width: avatarSize,
                        height: avatarSize,
                        borderRadius: '50%',
                        background: 'var(--brand)',
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: fontSize,
                        fontWeight: 600,
                        flexShrink: 0,
                    }, children: getInitials() }), !size || size !== 'sm' ? (_jsx("span", { style: {
                        fontSize: 13,
                        fontWeight: 600,
                        color: 'var(--text-1)',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        maxWidth: 120,
                    }, children: getDisplayName() })) : null] }));
    }
    // Sidebar variant
    return (_jsxs("div", { style: {
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '4px 0',
        }, children: [_jsx("div", { style: {
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    background: 'var(--brand)',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 13,
                    fontWeight: 600,
                    flexShrink: 0,
                }, children: getInitials() }), _jsxs("div", { style: { flex: 1, minWidth: 0 }, children: [_jsx("p", { style: {
                            fontSize: 12.5,
                            fontWeight: 600,
                            color: 'var(--text-1)',
                            margin: 0,
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                        }, children: getDisplayName() }), _jsx("p", { style: {
                            fontSize: 10.5,
                            color: 'var(--text-3)',
                            margin: 0,
                            textTransform: 'capitalize',
                        }, children: role || 'Utilisateur' })] })] }));
};
