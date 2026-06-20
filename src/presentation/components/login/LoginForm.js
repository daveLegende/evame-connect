import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { NeumorphicInput } from '@/presentation/components/ui/NeumorphicInput';
import { NeumorphicToggle } from '@/presentation/components/ui/NeumorphicToggle';
import { NeumorphicButton } from '@/presentation/components/ui/NeumorphicButton';
export const LoginForm = ({ email, setEmail, password, setPassword, rememberMe, setRememberMe, isLoading, onSubmit, }) => {
    return (_jsxs("form", { onSubmit: onSubmit, children: [_jsx(NeumorphicInput, { label: "Email", type: "email", value: email, onChange: setEmail, placeholder: "role@evame.tg", required: true }), _jsx(NeumorphicInput, { label: "Mot de passe", type: "password", value: password, onChange: setPassword, placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", required: true, rightAction: _jsx("button", { type: "button", style: {
                        background: 'none',
                        border: 'none',
                        fontSize: '0.7rem',
                        color: '#bbb',
                        cursor: 'pointer',
                        padding: 0,
                    }, children: "Oubli\u00E9 ?" }) }), _jsx("div", { style: { marginBottom: '24px' }, children: _jsx(NeumorphicToggle, { checked: rememberMe, onChange: setRememberMe, label: "Se souvenir de moi" }) }), _jsx(NeumorphicButton, { type: "submit", isLoading: isLoading, variant: "primary", children: "Se connecter" })] }));
};
