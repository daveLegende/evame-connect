// import { useState, FormEvent, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useAuthStore } from '@/presentation/stores/authStore';
// import { ROUTES } from '@/core/constants/routes';
// import { NeumorphicInput } from '@/presentation/components/ui/NeumorphicInput';
// import { NeumorphicToggle } from '@/presentation/components/ui/NeumorphicToggle';
// import { NeumorphicButton } from '@/presentation/components/ui/NeumorphicButton';
// import { Toast } from '@/presentation/components/ui/Toast/Toast';

// const DEMO_ACCOUNTS = [
//   { role: 'Commercial', email: 'commercial@evame.tg' },
//   { role: 'SAV', email: 'sav@evame.tg' },
//   { role: 'Direction', email: 'direction@evame.tg' },
// ];

// export const LoginPage = () => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [rememberMe, setRememberMe] = useState(false);
//   const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'warning' | 'info' } | null>(null);
//   const { login, isLoading, error } = useAuthStore();
//   const navigate = useNavigate();

//   // Afficher un toast quand une erreur survient
//   useEffect(() => {
//     if (error) {
//       setToast({ message: error, type: 'error' });
//     }
//   }, [error]);

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     await login(email, password);
//     if (useAuthStore.getState().user) {
//       navigate(ROUTES.DASHBOARD);
//     }
//   };

//   // Remplir un compte de démonstration
//   const fillDemoAccount = (demoEmail: string) => {
//     setEmail(demoEmail);
//     setPassword('evame123');
//     setToast({ 
//       message: `Compte ${demoEmail.split('@')[0]} chargé`, 
//       type: 'info' 
//     });
//   };

//   return (
//     <div style={{
//       minHeight: '100vh',
//       background: '#e8e8e8',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       padding: '1rem',
//       fontFamily: 'Inter, system-ui, sans-serif',
//     }}>
//       {/* Toast */}
//       {toast && (
//         <Toast
//           message={toast.message}
//           type={toast.type}
//           duration={3000}
//           onClose={() => setToast(null)}
//         />
//       )}

//       {/* Carte neumorphique */}
//       <div style={{
//         background: '#e8e8e8',
//         borderRadius: '24px',
//         padding: '32px 36px',
//         paddingTop: '70px',
//         width: '100%',
//         maxWidth: '400px',
//         boxShadow: '10px 10px 30px #c5c5c5, -10px -10px 30px #ffffff',
//         position: 'relative',
//         marginTop: '40px',
//       }}>

//         {/* Avatar logo */}
//         <div style={{
//           position: 'absolute',
//           top: '-40px',
//           left: '50%',
//           transform: 'translateX(-50%)',
//           width: '80px',
//           height: '80px',
//           borderRadius: '50%',
//           background: '#e8e8e8',
//           boxShadow: '6px 6px 16px #c5c5c5, -6px -6px 16px #ffffff',
//           padding: '5px',
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'center',
//         }}>
//           <div style={{
//             width: '100%',
//             height: '100%',
//             borderRadius: '50%',
//             overflow: 'hidden',
//             background: '#fff',
//             display: 'flex',
//             alignItems: 'center',
//             justifyContent: 'center',
//           }}>
//             <img
//               src="/image.png"
//               alt="EVAME"
//               style={{ width: '100%', height: '100%', objectFit: 'cover' }}
//               onError={(e) => {
//                 e.currentTarget.style.display = 'none';
//                 e.currentTarget.parentElement!.innerHTML =
//                   '<span style="font-size:1.6rem;font-weight:900;color:#CC2B2B">E</span>';
//               }}
//             />
//           </div>
//         </div>

//         {/* En-tête */}
//         <div style={{ textAlign: 'center', marginBottom: '24px' }}>
//           <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#CC2B2B', margin: 0 }}>
//             Bienvenue
//           </h1>
//           <p style={{ fontSize: '0.8rem', color: '#999', margin: '4px 0 0' }}>
//             Connectez-vous à votre compte
//           </p>
//         </div>

//         {/* Formulaire */}
//         <form onSubmit={handleSubmit}>
//           <NeumorphicInput
//             label="Email"
//             type="email"
//             value={email}
//             onChange={setEmail}
//             placeholder="role@evame.tg"
//             required
//           />

//           <NeumorphicInput
//             label="Mot de passe"
//             type="password"
//             value={password}
//             onChange={setPassword}
//             placeholder="••••••••"
//             required
//             rightAction={
//               <button type="button" style={{
//                 background: 'none', border: 'none',
//                 fontSize: '0.7rem', color: '#bbb', cursor: 'pointer', padding: 0,
//               }}>
//                 Oublié ?
//               </button>
//             }
//           />

//           <div style={{ marginBottom: '24px' }}>
//             <NeumorphicToggle
//               checked={rememberMe}
//               onChange={setRememberMe}
//               label="Se souvenir de moi"
//             />
//           </div>

//           <NeumorphicButton type="submit" isLoading={isLoading} variant="primary">
//             Se connecter
//           </NeumorphicButton>
//         </form>

//       </div>

//       <style>{`
//         @keyframes spin { to { transform: rotate(360deg); } }
//         input::placeholder { color: #ccc; }
//         input:focus { outline: none; }
//       `}</style>
//     </div>
//   );
// };



// src/presentation/pages/auth/LoginPage.tsx

import { useState, FormEvent, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/presentation/stores/authStore';
import { ROUTES } from '@/core/constants/routes';
import { Role } from '@/core/constants/roles';
import { getDefaultRouteForRole } from '@/core/hooks/useRoleRedirect';
import { NeumorphicInput } from '@/presentation/components/ui/NeumorphicInput';
import { NeumorphicToggle } from '@/presentation/components/ui/NeumorphicToggle';
import { NeumorphicButton } from '@/presentation/components/ui/NeumorphicButton';
import { Toast } from '@/presentation/components/ui/Toast/Toast';

const DEMO_ACCOUNTS = [
  { role: 'Commercial', email: 'commercial@evame.tg' },
  { role: 'SAV', email: 'sav@evame.tg' },
  { role: 'Direction', email: 'direction@evame.tg' },
];

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'warning' | 'info' } | null>(null);
  const { login, isLoading, error, user, init, isInitialized } = useAuthStore();
  const navigate = useNavigate();

  // ✅ Restaurer la session et rediriger si déjà connecté
  useEffect(() => {
    if (!isInitialized) {
      init();
    }
  }, [isInitialized, init]);

  // ✅ Rediriger si l'utilisateur est connecté
  useEffect(() => {
    if (user) {
      const defaultRoute = getDefaultRouteForRole(user.role as Role);
      navigate(defaultRoute, { replace: true });
    }
  }, [user, navigate]);

  // Afficher un toast quand une erreur survient
  useEffect(() => {
    if (error) {
      setToast({ message: error, type: 'error' });
    }
  }, [error]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await login(email, password);
    // La redirection est gérée par l'effet ci-dessus
  };

  // Remplir un compte de démonstration
  const fillDemoAccount = (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword('evame123');
    setToast({ 
      message: `Compte ${demoEmail.split('@')[0]} chargé`, 
      type: 'info' 
    });
  };

  // ✅ Afficher un loader pendant la vérification
  if (!isInitialized) {
    return (
      <div style={{
        minHeight: '100vh',
        background: '#e8e8e8',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'Inter, system-ui, sans-serif',
      }}>
        <div>Chargement...</div>
      </div>
    );
  }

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
      {/* Toast */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          duration={3000}
          onClose={() => setToast(null)}
        />
      )}

      {/* Carte neumorphique */}
      <div style={{
        background: '#e8e8e8',
        borderRadius: '24px',
        padding: '32px 36px',
        paddingTop: '70px',
        width: '100%',
        maxWidth: '400px',
        boxShadow: '10px 10px 30px #c5c5c5, -10px -10px 30px #ffffff',
        position: 'relative',
        marginTop: '40px',
      }}>

        {/* Avatar logo */}
        <div style={{
          position: 'absolute',
          top: '-40px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          background: '#e8e8e8',
          boxShadow: '6px 6px 16px #c5c5c5, -6px -6px 16px #ffffff',
          padding: '5px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <div style={{
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            overflow: 'hidden',
            background: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <img
              src="/image.png"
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

        {/* En-tête */}
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#CC2B2B', margin: 0 }}>
            Bienvenue
          </h1>
          <p style={{ fontSize: '0.8rem', color: '#999', margin: '4px 0 0' }}>
            Connectez-vous à votre compte
          </p>
        </div>

        {/* Formulaire */}
        <form onSubmit={handleSubmit}>
          <NeumorphicInput
            label="Email"
            type="email"
            value={email}
            onChange={setEmail}
            placeholder="role@evame.tg"
            required
          />

          <NeumorphicInput
            label="Mot de passe"
            type="password"
            value={password}
            onChange={setPassword}
            placeholder="••••••••"
            required
            rightAction={
              <button type="button" style={{
                background: 'none', border: 'none',
                fontSize: '0.7rem', color: '#bbb', cursor: 'pointer', padding: 0,
              }}>
                Oublié ?
              </button>
            }
          />

          <div style={{ marginBottom: '24px' }}>
            <NeumorphicToggle
              checked={rememberMe}
              onChange={setRememberMe}
              label="Se souvenir de moi"
            />
          </div>

          <NeumorphicButton type="submit" isLoading={isLoading} variant="primary">
            Se connecter
          </NeumorphicButton>
        </form>

        {/* ✅ Comptes de démonstration */}
        <div style={{ marginTop: '20px' }}>
          <p style={{ 
            fontSize: '0.7rem', 
            color: '#999', 
            textAlign: 'center',
            marginBottom: '8px'
          }}>
            Comptes de démonstration :
          </p>
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '8px',
            flexWrap: 'wrap',
          }}>
            {DEMO_ACCOUNTS.map((account) => (
              <button
                key={account.email}
                type="button"
                onClick={() => fillDemoAccount(account.email)}
                style={{
                  padding: '4px 12px',
                  fontSize: '0.65rem',
                  background: '#e8e8e8',
                  border: '1px solid #ddd',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  color: '#666',
                  transition: 'all 0.2s',
                  boxShadow: '2px 2px 4px #c5c5c5, -2px -2px 4px #ffffff',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#f0f0f0';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#e8e8e8';
                }}
              >
                {account.role}
              </button>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        input::placeholder { color: #ccc; }
        input:focus { outline: none; }
      `}</style>
    </div>
  );
};