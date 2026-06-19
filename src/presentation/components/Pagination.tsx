// src/presentation/pages/leasing/components/Pagination.tsx
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  startIndex: number;
  endIndex: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
  onItemsPerPageChange: (value: number) => void;
}

export const Pagination = ({
  currentPage,
  totalPages,
  totalItems,
  startIndex,
  endIndex,
  itemsPerPage,
  onPageChange,
  onItemsPerPageChange,
}: PaginationProps) => {
  if (totalItems === 0) return null;

  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    let start = 1;
    let end = totalPages;

    if (totalPages > maxVisible) {
      if (currentPage <= 3) {
        end = maxVisible;
      } else if (currentPage >= totalPages - 2) {
        start = totalPages - maxVisible + 1;
      } else {
        start = currentPage - 2;
        end = currentPage + 2;
      }
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  };

  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      flexWrap: "wrap",
      gap: 12,
      padding: "12px 16px",
      borderTop: "1px solid var(--border)",
      background: "var(--bg)",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 13, color: "var(--text-2)" }}>
        <span>{startIndex + 1} - {endIndex} sur {totalItems}</span>
        <select
          value={itemsPerPage}
          onChange={(e) => onItemsPerPageChange(Number(e.target.value))}
          style={{ padding: "4px 8px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-1)", fontSize: 12 }}
        >
          {[10, 20, 30, 50].map(n => <option key={n} value={n}>{n} par page</option>)}
        </select>
      </div>

      <div style={{ display: "flex", gap: 4 }}>
        <button onClick={() => onPageChange(1)} disabled={currentPage === 1} style={{ padding: "6px 10px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--surface)", color: currentPage === 1 ? "var(--text-3)" : "var(--text-1)", cursor: currentPage === 1 ? "not-allowed" : "pointer" }}>
          <ChevronsLeft size={16} />
        </button>
        <button onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1} style={{ padding: "6px 10px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--surface)", color: currentPage === 1 ? "var(--text-3)" : "var(--text-1)", cursor: currentPage === 1 ? "not-allowed" : "pointer" }}>
          <ChevronLeft size={16} />
        </button>

        {getPageNumbers().map(page => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            style={{
              padding: "6px 12px",
              borderRadius: 6,
              border: currentPage === page ? "2px solid var(--brand)" : "1px solid var(--border)",
              background: currentPage === page ? "var(--brand-light)" : "var(--surface)",
              color: currentPage === page ? "var(--brand)" : "var(--text-1)",
              fontWeight: currentPage === page ? 700 : 500,
              cursor: "pointer",
              minWidth: 36,
            }}
          >
            {page}
          </button>
        ))}

        <button onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages} style={{ padding: "6px 10px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--surface)", color: currentPage === totalPages ? "var(--text-3)" : "var(--text-1)", cursor: currentPage === totalPages ? "not-allowed" : "pointer" }}>
          <ChevronRight size={16} />
        </button>
        <button onClick={() => onPageChange(totalPages)} disabled={currentPage === totalPages} style={{ padding: "6px 10px", borderRadius: 6, border: "1px solid var(--border)", background: "var(--surface)", color: currentPage === totalPages ? "var(--text-3)" : "var(--text-1)", cursor: currentPage === totalPages ? "not-allowed" : "pointer" }}>
          <ChevronsRight size={16} />
        </button>
      </div>
    </div>
  );
};