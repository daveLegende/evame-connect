// // src/presentation/pages/ventes/components/SearchDropdown.tsx
// import { ReactNode } from "react";
// import { VenteFormField } from "./VenteFormField";

// interface SearchDropdownProps {
//   items: any[];
//   onSelect: (item: any) => void;
//   renderItem: (item: any) => ReactNode;
//   placeholder?: string;
//   searchValue: string;
//   setSearchValue: (value: string) => void;
//   showDropdown: boolean;
//   setShowDropdown: (value: boolean) => void;
//   label: string;
//   icon?: any;
//   required?: boolean;
//   error?: string;
// }

// export const SearchDropdown = ({
//   items,
//   onSelect,
//   renderItem,
//   placeholder = "Rechercher...",
//   searchValue,
//   setSearchValue,
//   showDropdown,
//   setShowDropdown,
//   label,
//   icon: Icon,
//   required = false,
//   error,
// }: SearchDropdownProps) => {
//   return (
//     <div style={{ position: "relative" }}>
//       <VenteFormField
//         label={label}
//         icon={Icon}
//         value={searchValue}
//         onChange={(e) => {
//           setSearchValue(e.target.value);
//           setShowDropdown(true);
//         }}
//         placeholder={placeholder}
//         required={required}
//         error={error}
//       />
//       {showDropdown && searchValue.length > 0 && (
//         <div
//           style={{
//             position: "absolute",
//             top: "100%",
//             left: 0,
//             right: 0,
//             background: "var(--surface)",
//             border: "1px solid var(--border)",
//             borderRadius: 8,
//             maxHeight: 200,
//             overflowY: "auto",
//             zIndex: 10,
//             marginTop: 4,
//             boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
//           }}
//         >
//           {items.length > 0 ? (
//             items.slice(0, 10).map((item) => (
//               <div
//                 key={item.id}
//                 onClick={() => onSelect(item)}
//                 style={{
//                   padding: "10px 14px",
//                   cursor: "pointer",
//                   borderBottom: "1px solid var(--border)",
//                   transition: "background 0.15s",
//                 }}
//                 onMouseEnter={(e) => (e.currentTarget.style.background = "var(--bg)")}
//                 onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
//               >
//                 {renderItem(item)}
//               </div>
//             ))
//           ) : (
//             <div style={{ padding: "12px", textAlign: "center", color: "var(--text-3)", fontSize: 13 }}>
//               Aucun résultat trouvé
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// src/presentation/pages/ventes/components/SearchDropdown.tsx
import { ReactNode } from "react";
import { VenteFormField } from "./VenteFormField";
import { Search } from "lucide-react";

interface SearchDropdownProps {
  items: any[];
  onSelect: (item: any) => void;
  renderItem: (item: any) => ReactNode;
  placeholder?: string;
  searchValue: string;
  setSearchValue: (value: string) => void;
  showDropdown: boolean;
  setShowDropdown: (value: boolean) => void;
  label: string;
  icon?: any;
  required?: boolean;
  error?: string;
}

export const SearchDropdown = ({
  items,
  onSelect,
  renderItem,
  placeholder = "Rechercher...",
  searchValue,
  setSearchValue,
  showDropdown,
  setShowDropdown,
  label,
  icon: Icon,
  required = false,
  error,
}: SearchDropdownProps) => {
  return (
    <div style={{ position: "relative" }}>
      <VenteFormField
        label={label}
        icon={Icon || Search}
        value={searchValue}
        onChange={(e: any) => {
          setSearchValue(e.target.value);
          setShowDropdown(true);
        }}
        placeholder={placeholder}
        required={required}
        error={error}
      />
      {showDropdown && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: 8,
            maxHeight: 250,
            overflowY: "auto",
            zIndex: 10,
            marginTop: 4,
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          }}
        >
          {items.length > 0 ? (
            items.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  onSelect(item);
                  setShowDropdown(false);
                }}
                style={{
                  padding: "10px 14px",
                  cursor: "pointer",
                  borderBottom: "1px solid var(--border)",
                  transition: "background 0.15s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "var(--bg)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
              >
                {renderItem(item)}
              </div>
            ))
          ) : (
            <div style={{ padding: "12px", textAlign: "center", color: "var(--text-3)", fontSize: 13 }}>
              Aucun résultat trouvé
            </div>
          )}
        </div>
      )}
    </div>
  );
};