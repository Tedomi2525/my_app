"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

interface EmployeeFilterProps {
    value: string;
    onChange: (department: string) => void;
}

const DEPARTMENTS = [
    "Tất cả",
    "Phòng dịch vụ",
    "Phòng nghiên cứu giải pháp",
    "Phòng xe tự hành",
    "Phòng kinh doanh",
];

export default function EmployeeFilter({ value, onChange }: EmployeeFilterProps) {
    const [open, setOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div ref={containerRef} className="relative w-fit">
            <button
                type="button"
                onClick={() => setOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 bg-white border border-gray-200 rounded-lg px-3 py-1.5 text-sm text-gray-700 shadow-xs hover:bg-gray-50"
            >
                <span>Phòng ban:</span>
                <span className="font-medium text-gray-900">{value}</span>
                <ChevronDown size={15} className="text-gray-500 shrink-0" />
            </button>

            {open && (
                <ul className="absolute left-0 mt-1 w-max min-w-full bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-20">
                    {DEPARTMENTS.map((dept) => (
                        <li key={dept}>
                            <button
                                type="button"
                                onClick={() => {
                                    onChange(dept);
                                    setOpen(false);
                                }}
                                className={`w-full text-left px-3 py-1.5 text-sm hover:bg-gray-100 ${
                                    value === dept ? "bg-gray-100 font-medium text-black" : "text-gray-700"
                                }`}
                            >
                                {dept}
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
