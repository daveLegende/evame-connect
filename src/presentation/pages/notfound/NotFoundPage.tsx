import { useNavigate } from 'react-router-dom';
import { FileQuestion, Home } from 'lucide-react';

export const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div style={{
      minHeight: '100vh',
      background: '#e8e8e8',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.5rem',
      fontFamily: 'Inter, system-ui, sans-serif',
    }}>
      <div className="not-found-card">
        <div className="not-found-icon">
          <div className="not-found-icon-inner">
            <FileQuestion size={40} color="#CC2B2B" />
          </div>
        </div>

        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <h1 style={{ fontSize: '4.5rem', fontWeight: 900, color: '#CC2B2B', margin: '0 0 10px', lineHeight: 1 }}>
            404
          </h1>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#1a2b4a', margin: '0 0 12px' }}>
            Page introuvable
          </h2>
          <p style={{ fontSize: '0.9rem', color: '#666', lineHeight: '1.6', margin: 0 }}>
            La page que vous recherchez n'existe pas ou vous n'avez pas l'autorisation d'y accéder.
          </p>
        </div>

        <button
          onClick={() => navigate('/')}
          style={{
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
          }}
          onMouseDown={(e) => {
            e.currentTarget.style.boxShadow = 'inset 2px 2px 5px #a02020';
            e.currentTarget.style.background = '#b52525';
          }}
          onMouseUp={(e) => {
            e.currentTarget.style.boxShadow = '3px 3px 6px #b52525, -1px -1px 4px #e06060';
            e.currentTarget.style.background = '#CC2B2B';
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#dd3c3c';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = '#CC2B2B';
          }}
        >
          <Home size={18} />
          Retourner à l'accueil
        </button>
      </div>

      <style>{`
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
      `}</style>
    </div>
  );
};