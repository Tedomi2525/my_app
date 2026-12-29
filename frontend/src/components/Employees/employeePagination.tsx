"use client";

interface EmployeePaginationProps {
    limit: number;
    onLimitChange: (newLimit: number) => void;
    currentPage: number;
    totalItems: number;
    onPageChange: (newPage: number) => void;
}

export default function EmployeePagination({
    limit,
    onLimitChange,
    currentPage,
    totalItems,
    onPageChange,
}: EmployeePaginationProps) {
    const totalPages = Math.ceil(totalItems / limit);

    const startItem = totalItems === 0 ? 0 : (currentPage - 1) * limit + 1;
    const endItem = Math.min(currentPage * limit, totalItems);

    return (
        <div className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mt-3">

            <div className="flex items-center gap-2">
                <select
                    id="limit-select"
                    value={limit}
                    onChange={(e) => onLimitChange(Number(e.target.value))}
                    className="border border-gray-300 rounded-md px-2 py-1 text-sm shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                >
                    <option value={10}>10</option>
                    <option value={25}>25</option>
                    <option value={50}>50</option>
                </select>
                <label htmlFor="limit-select" className="text-sm font-medium text-gray-700">
                    bản ghi/trang
                </label>
            </div>

   
            <div className="flex items-center justify-between sm:justify-end gap-3">
                <span className="text-xs sm:text-sm text-gray-700">
                    Hiển thị {startItem} - {endItem} trên {totalItems} bản ghi
                </span>

                <div className="flex items-center gap-1.5">

                    <button
                        onClick={() => onPageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        aria-label="Trang trước"
                        className="w-10 h-10 sm:w-8 sm:h-8 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 disabled:text-gray-300 disabled:bg-gray-50 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>

                    <button
                        onClick={() => onPageChange(currentPage + 1)}
                        disabled={currentPage >= totalPages || totalItems === 0}
                        aria-label="Trang sau"
                        className="w-10 h-10 sm:w-8 sm:h-8 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 disabled:text-gray-300 disabled:bg-gray-50 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
}
