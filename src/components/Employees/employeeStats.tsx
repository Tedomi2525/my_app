
"use client";

import { useState } from "react";
import { mockEmployees } from "@/data/employees";

interface EmployeeStatsProps {
    onStatusChange?: (status: string) => void;
}

export default function EmployeeStats({ onStatusChange }: EmployeeStatsProps) {
    const [select, setSelect] = useState("Tất cả");

    const totalCount = mockEmployees.length;
    const activeCount = mockEmployees.filter(
        (emp) => emp.trangThai === "Đang làm việc"
    ).length;
    const inactiveCount = mockEmployees.filter(
        (emp) => emp.trangThai === "Đã nghỉ việc"
    ).length;

    const stats = [
        { title: "Tất cả", value: totalCount },
        { title: "Đang làm việc", value: activeCount },
        { title: "Đã nghỉ việc", value: inactiveCount },
    ];

    const handleSelect = (title: string) => {
        setSelect(title);
        onStatusChange?.(title);
    };

    return (
        <div className="w-full bg-white border border-gray-200 rounded-xl p-2">
            <div className="flex items-center">
                {stats.map((item, index) => (
                    <div
                        key={index}
                        className={`flex-1 min-w-0 px-2 ${
                            index !== stats.length - 1
                                ? "border-r border-gray-200 rounded-none"
                                : ""
                        }`}
                    >
                        <button
                            onClick={() => handleSelect(item.title)}
                            className={`w-full max-w-[90%] mx-auto rounded-lg px-2 py-2 flex flex-col items-start justify-center gap-1 transition-colors  ${
                                select === item.title
                                    ? "bg-[#E7E7E7] text-black"
                                    : "bg-white text-black hover:bg-gray-50"
                            }`}
                        >
                            <span className="font-medium px-2">{item.title}</span>
                            <span className="font-semibold text-lg px-2">{item.value}</span>
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
