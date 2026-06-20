import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export const NeumorphicToggle = ({ checked, onChange, label }) => (_jsxs("div", { style: { display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', userSelect: 'none' }, onClick: () => onChange(!checked), children: [_jsx("div", { style: {
                width: '38px',
                height: '20px',
                borderRadius: '50px',
                background: '#e8e8e8',
                /* inset quand actif, relief quand inactif — pas de spread large */
                boxShadow: checked
                    ? 'inset 3px 3px 6px #d0d0d0, inset -3px -3px 6px #ffffff'
                    : '3px 3px 6px #d0d0d0, -3px -3px 6px #ffffff',
                position: 'relative',
                transition: 'box-shadow 0.25s ease',
                flexShrink: 0,
            }, children: _jsx("div", { style: {
                    position: 'absolute',
                    top: '2px',
                    left: checked ? '20px' : '2px',
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    background: checked ? '#CC2B2B' : '#c8c8c8',
                    /* Ombre légère, spread = 0 pour rester dans le track */
                    boxShadow: '1px 1px 3px rgba(0,0,0,0.2)',
                    transition: 'left 0.25s ease, background 0.25s ease',
                } }) }), label && (_jsx("span", { style: { fontSize: '0.78rem', color: '#888' }, children: label }))] }));
