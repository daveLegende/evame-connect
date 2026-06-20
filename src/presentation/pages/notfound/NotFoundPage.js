import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useNavigate } from 'react-router-dom';
import { FileQuestion, Home } from 'lucide-react';
export const NotFoundPage = () => {
    const navigate = useNavigate();
    return (_jsxs("div", { style: {
            minHeight: '100vh',
            background: '#e8e8e8',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem',
            fontFamily: 'Inter, system-ui, sans-serif',
        }, children: [_jsxs("div", { className: "not-found-card", children: [_jsx("div", { className: "not-found-icon", children: _jsx("div", { className: "not-found-icon-inner", children: _jsx(FileQuestion, { size: 40, color: "#CC2B2B" }) }) }), _jsxs("div", { style: { textAlign: 'center', marginBottom: '28px' }, children: [_jsx("h1", { style: { fontSize: '4.5rem', fontWeight: 900, color: '#CC2B2B', margin: '0 0 10px', lineHeight: 1 }, children: "404" }), _jsx("h2", { style: { fontSize: '1.4rem', fontWeight: 700, color: '#1a2b4a', margin: '0 0 12px' }, children: "Page introuvable" }), _jsx("p", { style: { fontSize: '0.9rem', color: '#666', lineHeight: '1.6', margin: 0 }, children: "La page que vous recherchez n'existe pas ou vous n'avez pas l'autorisation d'y acc\u00E9der." })] }), _jsxs("button", { onClick: () => navigate('/'), style: {
                            width: '100%',
                            height: '46px',
                            borderRadius: '50px',
                            border: 'none',
                            background: '#CC2B2B',
                            color: '#fff',
                            fontSize: '0.85rem',
                            fontWeight: 700,
                            letterSpacing: '0.08em',
                            cursor: 'pointer',
                            boxShadow: '3px 3px 6px #b52525, -1px -1px 4px #e06060',
                            transition: 'all 0.2s ease',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px',
                            textTransform: 'uppercase',
                        }, onMouseDown: (e) => {
                            e.currentTarget.style.boxShadow = 'inset 2px 2px 5px #a02020';
                            e.currentTarget.style.background = '#b52525';
                        }, onMouseUp: (e) => {
                            e.currentTarget.style.boxShadow = '3px 3px 6px #b52525, -1px -1px 4px #e06060';
                            e.currentTarget.style.background = '#CC2B2B';
                        }, onMouseEnter: (e) => {
                            e.currentTarget.style.background = '#dd3c3c';
                        }, onMouseLeave: (e) => {
                            e.currentTarget.style.background = '#CC2B2B';
                        }, children: [_jsx(Home, { size: 18 }), "Retourner \u00E0 l'accueil"] })] }), _jsx("style", { children: `
        .not-found-card {
          background: #e8e8e8;
          border-radius: 24px;
          padding: 40px 36px;
          padding-top: 70px;
          width: 100%;
          max-width: 420px;
          position: relative;
          margin-top: 40px;
          box-shadow: 8px 8px 20px rgba(163, 163, 163, 0.55), -8px -8px 20px rgba(255, 255, 255, 0.75);
          animation: cardSlideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .not-found-icon {
          position: absolute;
          top: -40px;
          left: 50%;
          transform: translateX(-50%);
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: #e8e8e8;
          padding: 5px;
          display: flex;
          align-items: center;
          justifyContent: center;
          box-shadow: 6px 6px 14px rgba(163, 163, 163, 0.55), -6px -6px 14px rgba(255, 255, 255, 0.75);
        }
        .not-found-icon-inner {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          overflow: hidden;
          background: #fff;
          display: flex;
          align-items: center;
          justifyContent: center;
          box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.04);
        }
        @keyframes cardSlideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      ` })] }));
};
