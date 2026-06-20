import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
export const NeumorphicInput = ({ label, type = 'text', value, onChange, placeholder, required, rightAction, }) => {
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === 'password';
    const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;
    return (_jsxs("div", { style: { marginBottom: '16px' }, children: [_jsxs("div", { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }, children: [_jsx("label", { style: { fontSize: '0.75rem', fontWeight: 600, color: '#CC2B2B', letterSpacing: '0.05em' }, children: label }), rightAction] }), _jsxs("div", { style: {
                    borderRadius: '50px',
                    background: '#e8e8e8',
                    boxShadow: 'inset 5px 5px 10px #d0d0d0, inset -5px -5px 10px #ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    paddingRight: isPassword ? '10px' : 0,
                    height: '44px',
                }, children: [_jsx("input", { type: inputType, value: value, onChange: (e) => onChange(e.target.value), placeholder: placeholder, required: required, style: {
                            flex: 1,
                            border: 'none',
                            outline: 'none',
                            background: 'transparent',
                            padding: '0 18px',
                            fontSize: '0.85rem',
                            color: '#333',
                            borderRadius: '50px',
                            height: '100%',
                            width: '100%',
                            boxSizing: 'border-box',
                        } }), isPassword && (_jsx("button", { type: "button", onClick: () => setShowPassword((p) => !p), style: {
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            color: '#bbb',
                            display: 'flex',
                            alignItems: 'center',
                            padding: '4px',
                            flexShrink: 0,
                        }, children: showPassword ? _jsx(EyeOff, { size: 16 }) : _jsx(Eye, { size: 16 }) }))] })] }));
};
