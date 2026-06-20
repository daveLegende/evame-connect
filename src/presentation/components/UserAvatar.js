import { jsx as _jsx } from "react/jsx-runtime";
export const UserAvatar = ({ user, size = "md", onClick, className = "", }) => {
    const getInitials = () => {
        if (user?.prenom && user?.nom) {
            return `${user.prenom[0]}${user.nom[0]}`.toUpperCase();
        }
        if (user?.prenom) {
            return user.prenom[0].toUpperCase();
        }
        if (user?.nom) {
            return user.nom[0].toUpperCase();
        }
        if (user?.email) {
            return user.email[0].toUpperCase();
        }
        return "U";
    };
    const sizeMap = {
        sm: { size: 28, fontSize: 10 },
        md: { size: 32, fontSize: 12 },
        lg: { size: 40, fontSize: 14 },
    };
    const { size: avatarSize, fontSize } = sizeMap[size];
    return (_jsx("div", { className: `al-user-avatar ${className}`, style: {
            width: avatarSize,
            height: avatarSize,
            borderRadius: "var(--radius-sm)",
            background: "var(--brand)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            fontWeight: 700,
            fontSize,
            flexShrink: 0,
            cursor: onClick ? "pointer" : "default",
        }, onClick: onClick, children: getInitials() }));
};
export default UserAvatar;
