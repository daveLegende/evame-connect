import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

interface NeumorphicInputProps {
  label: string;
  type?: 'email' | 'password' | 'text';
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  required?: boolean;
  rightAction?: React.ReactNode;
}

export const NeumorphicInput = ({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  required,
  rightAction,
}: NeumorphicInputProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

  return (
    <div style={{ marginBottom: '16px' }}>
      {/* Label row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
        <label style={{ fontSize: '0.75rem', fontWeight: 600, color: '#CC2B2B', letterSpacing: '0.05em' }}>
          {label}
        </label>
        {rightAction}
      </div>

      {/* Input wrapper inset */}
      <div style={{
        borderRadius: '50px',
        background: '#e8e8e8',
        boxShadow: 'inset 5px 5px 10px #d0d0d0, inset -5px -5px 10px #ffffff',
        display: 'flex',
        alignItems: 'center',
        paddingRight: isPassword ? '10px' : 0,
        height: '44px',
      }}>
        <input
          type={inputType}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required={required}
          style={{
            flex: 1,
            border: 'none',
            outline: 'none',
            background: 'transparent',
            padding: '0 18px',
            fontSize: '0.85rem',
            color: '#333',
            borderRadius: '50px',
            height: '100%',
            width: '100%',
            boxSizing: 'border-box',
          }}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((p) => !p)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#bbb',
              display: 'flex',
              alignItems: 'center',
              padding: '4px',
              flexShrink: 0,
            }}
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        )}
      </div>
    </div>
  );
};