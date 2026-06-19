// src/presentation/pages/ventes/components/VenteFormField.tsx
import { ReactNode } from "react";

interface VenteFormFieldProps {
  label: string;
  icon?: any;
  type?: string;
  name?: string;
  value: any;
  onChange: (e: any) => void;
  placeholder?: string;
  required?: boolean;
  error?: string;
  disabled?: boolean;
  options?: Array<{ value: string; label: string }>;
  children?: ReactNode;
  min?: any;
  max?: any;
}

export const VenteFormField = ({
  label,
  icon: Icon,
  type = "text",
  name,
  value,
  onChange,
  placeholder,
  required = false,
  error,
  disabled = false,
  options,
  children,
  min,
  max
}: VenteFormFieldProps) => {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <label style={{ fontSize: 12, fontWeight: 600, color: "var(--text-2)", display: "flex", alignItems: "center", gap: 6 }}>
        {Icon && <Icon size={14} />}
        {label}
        {required && <span style={{ color: "var(--danger)" }}>*</span>}
      </label>
      {type === "select" ? (
        <select
          name={name}
          value={value}
          onChange={onChange}
          disabled={disabled}
          style={{
            padding: "10px 12px",
            borderRadius: 8,
            border: `1px solid ${error ? "var(--danger)" : "var(--border)"}`,
            background: disabled ? "var(--bg)" : "var(--surface)",
            color: "var(--text-1)",
            fontSize: 13,
            outline: "none",
            transition: "all 0.2s",
            width: "100%",
            cursor: disabled ? "not-allowed" : "pointer",
          }}
        >
          <option value="">Sélectionner...</option>
          {options?.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          style={{
            padding: "10px 12px",
            borderRadius: 8,
            border: `1px solid ${error ? "var(--danger)" : "var(--border)"}`,
            background: disabled ? "var(--bg)" : "var(--surface)",
            color: "var(--text-1)",
            fontSize: 13,
            outline: "none",
            transition: "all 0.2s",
            width: "100%",
            cursor: disabled ? "not-allowed" : "text",
          }}
        />
      )}
      {error && <span style={{ fontSize: 11, color: "var(--danger)" }}>{error}</span>}
      {children}
    </div>
  );
};