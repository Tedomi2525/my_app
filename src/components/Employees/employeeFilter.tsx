"use client";

import { useState } from "react";
interface EmployeeFilterProps {
    onFilterChange?: (department: string) => void;
}

export default function EmployeeFilter({onFilterChange}:EmployeeFilterProps) {
    const [select, setSelect] = useState("Tất cả");
    const handleChange = (value : string) =>{
        setSelect(value)
        onFilterChange?.(value) ;
    };
    return (
        <div className="bg-white rounded-lg w-fit  ">
            <div className="flex items-center ">
                <label htmlFor="filter" className="text-sm font-medium text-gray-700 rounded-lg px-1 py-1">
                    Phòng ban:
                </label>
                <select
                    id="filter"
                    value={select}
                    onChange={(e) => handleChange(e.target.value)}
                    className=" w-36 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                >
                    <option value="Tất cả">Tất cả</option>
                    <option value="Phòng dịch vụ">Phòng dịch vụ</option>
                    <option value="Phòng nghiên cứu giải pháp">Phòng nghiên cứu giải pháp</option>
                    <option value="Phòng xe tự hành">Phòng xe tự hành</option>
                    <option value="Phòng kinh doanh">Phòng kinh doanh</option>
                </select>
            </div>
        </div>
    );
}