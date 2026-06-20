import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { VenteFormField } from "./VenteFormField";
import { Search } from "lucide-react";
export const SearchDropdown = ({ items, onSelect, renderItem, placeholder = "Rechercher...", searchValue, setSearchValue, showDropdown, setShowDropdown, label, icon: Icon, required = false, error, }) => {
    return (_jsxs("div", { style: { position: "relative" }, children: [_jsx(VenteFormField, { label: label, icon: Icon || Search, value: searchValue, onChange: (e) => {
                    setSearchValue(e.target.value);
                    setShowDropdown(true);
                }, placeholder: placeholder, required: required, error: error }), showDropdown && (_jsx("div", { style: {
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
                }, children: items.length > 0 ? (items.map((item) => (_jsx("div", { onClick: () => {
                        onSelect(item);
                        setShowDropdown(false);
                    }, style: {
                        padding: "10px 14px",
                        cursor: "pointer",
                        borderBottom: "1px solid var(--border)",
                        transition: "background 0.15s",
                    }, onMouseEnter: (e) => (e.currentTarget.style.background = "var(--bg)"), onMouseLeave: (e) => (e.currentTarget.style.background = "transparent"), children: renderItem(item) }, item.id)))) : (_jsx("div", { style: { padding: "12px", textAlign: "center", color: "var(--text-3)", fontSize: 13 }, children: "Aucun r\u00E9sultat trouv\u00E9" })) }))] }));
};
