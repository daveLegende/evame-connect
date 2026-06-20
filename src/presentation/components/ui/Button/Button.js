"use strict";
// import { ReactNode, ButtonHTMLAttributes } from 'react';
// import { Loader2 } from 'lucide-react';
// import { styles } from './Button.module';
// interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
//   children: ReactNode;
//   variant?: 'primary' | 'secondary' | 'outline';
//   size?: 'sm' | 'md' | 'lg';
//   loading?: boolean;
//   fullWidth?: boolean;
// }
// export const Button = ({
//   children,
//   variant = 'primary',
//   size = 'md',
//   loading = false,
//   fullWidth = false,
//   disabled,
//   className = '',
//   ...props
// }: ButtonProps) => {
//   const baseStyles = styles.btn;
//   const variantStyles = styles[variant];
//   const sizeStyles = styles[size];
//   const widthStyle = fullWidth ? styles.fullWidth : '';
//   return (
//     <button
//       className={`${baseStyles} ${variantStyles} ${sizeStyles} ${widthStyle} ${className}`}
//       disabled={disabled || loading}
//       {...props}
//     >
//       {loading ? (
//         <>
//           <Loader2 className={styles.spinner} size={18} />
//           {children}
//         </>
//       ) : (
//         children
//       )}
//     </button>
//   );
// };
