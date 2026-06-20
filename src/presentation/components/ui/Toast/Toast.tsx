import { useEffect, useState } from 'react';
import { X, CheckCircle, XCircle, AlertTriangle, Info } from 'lucide-react';

interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'warning' | 'info';
  duration?: number;
  onClose?: () => void;
}

export const Toast = ({
  message,
  type = 'error',
  duration = 3000,
  onClose,
}: ToastProps) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      onClose?.();
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  if (!isVisible) return null;

  const config = {
    success: { icon: CheckCircle, color: '#22c55e' },
    error:   { icon: XCircle,     color: '#e24b4a' },
    warning: { icon: AlertTriangle, color: '#f59e0b' },
    info:    { icon: Info,         color: '#378add' },
  };

  const { icon: Icon, color } = config[type];

  return (
    <div
      style={{
        position: 'fixed',
        top: '20px',
        right: '20px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '14px 18px',
        minWidth: '280px',
        maxWidth: '420px',
        background: '#ffffff',
        border: '0.5px solid rgba(0,0,0,0.1)',
        borderLeft: `3px solid ${color}`,
        borderRadius: '12px',
        borderTopLeftRadius: 0,
        borderBottomLeftRadius: 0,
        boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
        zIndex: 9999,
        animation: 'toastIn 0.25s ease',
      }}
    >
      <Icon size={18} color={color} style={{ flexShrink: 0 }} />

      <span style={{ fontSize: '14px', color: '#111', flex: 1, lineHeight: 1.4 }}>
        {message}
      </span>

      <button
        onClick={() => { setIsVisible(false); onClose?.(); }}
        aria-label="Fermer"
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: '#999',
          padding: '2px',
          display: 'flex',
          alignItems: 'center',
          borderRadius: '4px',
          transition: 'color 0.15s',
        }}
        onMouseEnter={e => (e.currentTarget.style.color = '#333')}
        onMouseLeave={e => (e.currentTarget.style.color = '#999')}
      >
        <X size={16} />
      </button>

      <style>{`
        @keyframes toastIn {
          from { transform: translateX(110%); opacity: 0; }
          to   { transform: translateX(0);    opacity: 1; }
        }
      `}</style>
    </div>
  );
};