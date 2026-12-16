"use client";

import { useState } from "react";

export default function EmployeePagination() {
    const [limit, setLimit] = useState<number>(10);
    return (
        <div className="w-full bg-white border border-gray-200 rounded-b-xl p-2 flex items-center gap-2 justify-between">
            <div className="">
                <select
                    id="filter"
                    value={limit}
                    onChange={(e) => setLimit(Number(e.target.value))}
                    className="  border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                >
                    <option value="10">10</option>
                    <option value="25">25</option>
                    <option value="50">50</option>
                </select>
                <label htmlFor="filter" className="text-sm font-medium text-gray-700 rounded-lg px-1 py-1">
                    bản ghi/trang
                </label>
            </div>
            <div className="">
                lab
            </div>
        </div>
    );
}