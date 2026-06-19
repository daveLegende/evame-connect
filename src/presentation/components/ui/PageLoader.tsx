// src/presentation/components/ui/PageLoader.tsx
export const PageLoader = ({ message = 'Chargement...' }: { message?: string }) => (
  <div style={{
    minHeight: '100vh',
    background: '#e8e8e8',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'Inter, system-ui, sans-serif',
    color: '#999',
    fontSize: '0.85rem',
  }}>
    {message}
  </div>
);