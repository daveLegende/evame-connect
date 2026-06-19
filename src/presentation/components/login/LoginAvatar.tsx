// src/presentation/components/ui/LoginAvatar.tsx
export const LoginAvatar = () => (
  <div className="login-avatar">
    <div className="login-avatar-inner">
      <img
        src="/evame.png"
        alt="EVAME"
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        onError={(e) => {
          e.currentTarget.style.display = 'none';
          e.currentTarget.parentElement!.innerHTML =
            '<span style="font-size:1.6rem;font-weight:900;color:#CC2B2B">E</span>';
        }}
      />
    </div>
  </div>
);