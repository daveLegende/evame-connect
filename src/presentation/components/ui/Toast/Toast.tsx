import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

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
  onClose 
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

  const icons = {
    success: '✅',
    error: '❌',
    warning: '⚠️',
    info: 'ℹ️'
  };

  const colors = {
    success: { border: '#22c55e', bg: '#f0fdf4' },
    error: { border: '#CC2B2B', bg: '#fef2f2' },
    warning: { border: '#f59e0b', bg: '#fffbeb' },
    info: { border: '#3b82f6', bg: '#eff6ff' }
  };

  return (
    <div style={{
      position: 'fixed',
      top: '20px',
      right: '20px',
      padding: '14px 20px',
      borderRadius: '12px',
      background: colors[type].bg,
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      minWidth: '280px',
      maxWidth: '450px',
      zIndex: 9999,
      animation: 'slideIn 0.3s ease',
      borderLeft: `4px solid ${colors[type].border}`,
    }}>
      <span style={{ fontSize: '1.2rem', flexShrink: 0 }}>{icons[type]}</span>
      <span style={{ fontSize: '0.85rem', color: '#333', flex: 1 }}>{message}</span>
      <button 
        onClick={() => {
          setIsVisible(false);
          onClose?.();
        }}
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: '#999',
          padding: '4px',
          display: 'flex',
          alignItems: 'center',
          transition: 'color 0.2s',
        }}
        onMouseEnter={(e) => e.currentTarget.style.color = '#333'}
        onMouseLeave={(e) => e.currentTarget.style.color = '#999'}
      >
        <X size={16} />
      </button>

      <style>{`
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};