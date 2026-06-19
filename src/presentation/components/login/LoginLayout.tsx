// src/presentation/pages/auth/components/LoginLayout.tsx
import { ReactNode } from 'react';

interface LoginLayoutProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
}

export const LoginLayout = ({ children, title = "Bienvenue", subtitle = "Connectez-vous à votre compte" }: LoginLayoutProps) => {
  return (
    <div style={{
      minHeight: '100vh',
      background: '#e8e8e8',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1rem',
      fontFamily: 'Inter, system-ui, sans-serif',
    }}>
      <div className="login-card">
        <div className="login-avatar">
          <div className="login-avatar-inner">
            <img
              src="/evame.png"
              alt="EVAME"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.parentElement!.innerHTML = '<span style="font-size:1.6rem;font-weight:900;color:#CC2B2B">E</span>';
              }}
            />
          </div>
        </div>

        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#CC2B2B', margin: 0 }}>{title}</h1>
          <p style={{ fontSize: '0.8rem', color: '#999', margin: '4px 0 0' }}>{subtitle}</p>
        </div>

        {children}
      </div>

      <style>{`
        .login-card {
          background: #e8e8e8;
          border-radius: 24px;
          padding: 32px 36px;
          padding-top: 70px;
          width: 100%;
          max-width: 400px;
          position: relative;
          margin-top: 40px;
          box-shadow: 8px 8px 20px rgba(163, 163, 163, 0.55), -8px -8px 20px rgba(255, 255, 255, 0.75);
        }
        .login-avatar {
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
          justify-content: center;
          box-shadow: 6px 6px 14px rgba(163, 163, 163, 0.55), -6px -6px 14px rgba(255, 255, 255, 0.75);
        }
        .login-avatar-inner {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          overflow: hidden;
          background: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.04);
        }
        input::placeholder { color: #ccc; }
        input:focus { outline: none; }
      `}</style>
    </div>
  );
};