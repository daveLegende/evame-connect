import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { Loader2 } from 'lucide-react';
export const NeumorphicButton = ({ children, type = 'button', isLoading = false, disabled = false, onClick, variant = 'primary', }) => {
    const isPrimary = variant === 'primary';
    return (_jsx("button", { type: type, disabled: disabled || isLoading, onClick: onClick, style: {
            width: '100%',
            height: '44px',
            borderRadius: '50px',
            border: 'none',
            background: isPrimary ? (disabled || isLoading ? '#e08080' : '#CC2B2B') : 'transparent',
            color: isPrimary ? '#fff' : '#999',
            fontSize: '0.85rem',
            fontWeight: 700,
            letterSpacing: '0.08em',
            cursor: disabled || isLoading ? 'not-allowed' : 'pointer',
            /* Ombre nette sans débordement — spread réduit à 0 */
            boxShadow: isPrimary
                ? (isLoading
                    ? 'inset 2px 2px 5px #a02020'
                    : '3px 3px 6px #b52525, -1px -1px 4px #e06060')
                : 'none',
            transition: 'box-shadow 0.2s ease, background 0.2s ease',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            textTransform: 'uppercase',
        }, children: isLoading ? (_jsxs(_Fragment, { children: [_jsx(Loader2, { size: 16, style: { animation: 'spin 1s linear infinite' } }), "Connexion..."] })) : children }));
};
