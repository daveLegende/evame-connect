// import { InputHTMLAttributes, useState } from 'react';
// import { Eye, EyeOff } from 'lucide-react';
// import styles from './Input.module.ts';

// interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
//   label?: string;
//   error?: string;
//   icon?: React.ReactNode;
//   showPasswordToggle?: boolean;
//   onTogglePassword?: () => void;
// }

// export const Input = ({
//   label,
//   error,
//   icon,
//   showPasswordToggle = false,
//   onTogglePassword,
//   type = 'text',
//   className = '',
//   ...props
// }: InputProps) => {
//   const [showPassword, setShowPassword] = useState(false);

//   const inputType = showPasswordToggle && showPassword ? 'text' : type;

//   const handleTogglePassword = () => {
//     setShowPassword(!showPassword);
//     onTogglePassword?.();
//   };

//   return (
//     <div className={styles.container}>
//       {label && <label className={styles.label}>{label}</label>}
      
//       <div className={styles.wrapper}>
//         {icon && <div className={styles.icon}>{icon}</div>}
        
//         <input
//           type={inputType}
//           className={`
//             ${styles.input} 
//             ${icon ? styles.withIcon : ''} 
//             ${error ? styles.error : ''} 
//             ${className}
//           `}
//           {...props}
//         />

//         {showPasswordToggle && (
//           <button
//             type="button"
//             onClick={handleTogglePassword}
//             className={styles.toggleButton}
//           >
//             {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
//           </button>
//         )}
//       </div>

//       {error && <span className={styles.errorMessage}>{error}</span>}
//     </div>
//   );
// };