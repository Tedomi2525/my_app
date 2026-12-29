"use client";

import { Search, X } from "lucide-react";
import { useState } from "react";
import type { SortOrder } from "./employeeList";

interface EmployeeToolbarProps {
    sort: SortOrder;
    onSortChange: (sort: SortOrder) => void;
}

export default function EmployeeToolbar({ sort, onSortChange }: EmployeeToolbarProps) {
    const [showSearch, setShowSearch] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");

    const sortBtn = (value: SortOrder) =>
        `px-4 py-2 rounded-lg ${
            sort === value ? "bg-[#E5E7EB] text-black" : "bg-white text-gray-700 hover:bg-gray-100"
        }`;

    return (
        <div className="flex flex-wrap items-center justify-between gap-2 w-full bg-white rounded-t-lg p-2">
            <div className="flex items-center gap-2 ml-0 md:ml-8">
                <button onClick={() => onSortChange("newest")} className={sortBtn("newest")}>
                    Mới nhất
                </button>
                <button onClick={() => onSortChange("oldest")} className={sortBtn("oldest")}>
                    Cũ nhất
                </button>
            </div>
            <div className="flex items-center gap-2 shrink-0">
                {showSearch && (
                    <input
                        type="text"
                        placeholder="Tìm kiếm nhân viên..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="border rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                )}
                <button
                    onClick={() => setShowSearch(!showSearch)}
                    className="px-4 py-2 rounded-lg bg-white text-gray-700 hover:bg-gray-100"
                >
                    {showSearch ? <X size={20} /> : <Search size={20} />}
                </button>
            </div>
        </div>
    );
}