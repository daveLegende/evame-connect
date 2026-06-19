// src/presentation/components/ui/SearchBar.tsx
import { Search, X } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  onFilterToggle?: () => void;
  showFilter?: boolean;
  filterCount?: number;
}

export const SearchBar = ({
  value,
  onChange,
  placeholder = "Rechercher...",
  onFilterToggle,
  showFilter,
  filterCount = 0,
}: SearchBarProps) => {
  return (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
      <div
        style={{
          flex: 1,
          minWidth: 200,
          display: "flex",
          alignItems: "center",
          gap: 8,
          background: "var(--bg)",
          border: "1px solid var(--border)",
          borderRadius: 8,
          padding: "0 12px",
          transition: "all 0.2s",
        }}
      >
        <Search size={18} color="var(--text-3)" />
        <input
          type="text"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          style={{
            flex: 1,
            border: "none",
            background: "transparent",
            padding: "8px 0",
            fontSize: 13,
            color: "var(--text-1)",
            outline: "none",
          }}
        />
        {value && (
          <button
            onClick={() => onChange("")}
            style={{
              background: "none",
              border: "none",
              color: "var(--text-3)",
              cursor: "pointer",
              padding: 4,
            }}
          >
            <X size={16} />
          </button>
        )}
      </div>

      {onFilterToggle && (
        <button
          onClick={onFilterToggle}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            padding: "8px 16px",
            background: showFilter ? "var(--brand-light)" : "var(--bg)",
            border: "1px solid var(--border)",
            borderRadius: 8,
            fontSize: 13,
            fontWeight: 500,
            color: showFilter ? "var(--brand)" : "var(--text-2)",
            cursor: "pointer",
            transition: "all 0.2s",
          }}
        >
          <Search size={16} />
          Filtres
          {filterCount > 0 && (
            <span
              style={{
                background: "var(--brand)",
                color: "white",
                borderRadius: "50%",
                width: 18,
                height: 18,
                fontSize: 10,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {filterCount}
            </span>
          )}
        </button>
      )}
    </div>
  );
};