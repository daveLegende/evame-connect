// src/presentation/pages/auth/components/LoginForm.tsx
import { FormEvent } from 'react';
import { NeumorphicInput } from '@/presentation/components/ui/NeumorphicInput';
import { NeumorphicToggle } from '@/presentation/components/ui/NeumorphicToggle';
import { NeumorphicButton } from '@/presentation/components/ui/NeumorphicButton';

interface LoginFormProps {
  email: string;
  setEmail: (value: string) => void;
  password: string;
  setPassword: (value: string) => void;
  rememberMe: boolean;
  setRememberMe: (value: boolean) => void;
  isLoading: boolean;
  onSubmit: (e: FormEvent) => void;
}

export const LoginForm = ({
  email,
  setEmail,
  password,
  setPassword,
  rememberMe,
  setRememberMe,
  isLoading,
  onSubmit,
}: LoginFormProps) => {
  return (
    <form onSubmit={onSubmit}>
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
            background: 'none',
            border: 'none',
            fontSize: '0.7rem',
            color: '#bbb',
            cursor: 'pointer',
            padding: 0,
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
  );
};