import React from "react";

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
    if (totalPages <= 1) return null;

    const pages = [];
    for (let i = 1; i <= totalPages; i++) pages.push(i);

    const visible = pages.filter(
        (p) => p === 1 || p === totalPages || Math.abs(p - currentPage) <= 1
    );

    return (
        <nav className="flex items-center justify-center gap-1 mt-8" aria-label="Pagination">
            <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="btn-secondary px-3 py-1.5 text-xs disabled:opacity-40"
            >
                ‹ Prev
            </button>

            {visible.map((page, idx) => {
                const prev = visible[idx - 1];
                const showEllipsis = prev && page - prev > 1;
                return (
                    <React.Fragment key={page}>
                        {showEllipsis && (
                            <span className="px-2 text-gray-400 text-sm">…</span>
                        )}
                        <button
                            onClick={() => onPageChange(page)}
                            className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors
                ${page === currentPage
                                ? "bg-indigo-600 text-white shadow-sm"
                                : "text-gray-600 hover:bg-gray-100"
                            }`}
                        >
                            {page}
                        </button>
                    </React.Fragment>
                );
            })}

            <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="btn-secondary px-3 py-1.5 text-xs disabled:opacity-40"
            >
                Next ›
            </button>
        </nav>
    );
};

export default Pagination;