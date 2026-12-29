"use client";

import { useState } from "react";
import EmployeeStats from "./employeeStats";
import EmployeeFilter from "./employeeFilter";
import EmployeeTable from "./employeeTable";
import type { Employee } from "@/data/employees";

export type SortOrder = "newest" | "oldest";
export const ALL = "Tất cả";

export default function EmployeeList({
    initialEmployees,
}: {
    initialEmployees: Employee[];
}) {
    const [department, setDepartment] = useState(ALL);
    const [status, setStatus] = useState(ALL);
    const [sort, setSort] = useState<SortOrder>("newest");
    const [currentPage, setCurrentPage] = useState(1);
    const [limit, setLimit] = useState(10);

    const byDepartment =
        department === ALL
            ? initialEmployees
            : initialEmployees.filter((emp) => emp.phongBan.includes(department));

    const byStatus =
        status === ALL ? byDepartment : byDepartment.filter((emp) => emp.trangThai === status);

    const filteredEmployees = [...byStatus].sort((a, b) =>
        sort === "newest"
            ? b.ngayBatDau.localeCompare(a.ngayBatDau)
            : a.ngayBatDau.localeCompare(b.ngayBatDau)
    );

    const handleDepartmentChange = (value: string) => {
        setDepartment(value);
        setCurrentPage(1);
    };
    const handleStatusChange = (value: string) => {
        setStatus(value);
        setCurrentPage(1);
    };
    const handleSortChange = (value: SortOrder) => {
        setSort(value);
        setCurrentPage(1);
    };
    const handleLimitChange = (value: number) => {
        setLimit(value);
        setCurrentPage(1);
    };

    return (
        <div>
            <div className="p-4">
                <EmployeeFilter value={department} onChange={handleDepartmentChange} />
            </div>
            <EmployeeStats
                employees={byDepartment}
                value={status}
                onChange={handleStatusChange}
            />
            <div className="my-4">
                <EmployeeTable
                    employees={filteredEmployees}
                    sort={sort}
                    onSortChange={handleSortChange}
                    currentPage={currentPage}
                    onPageChange={setCurrentPage}
                    limit={limit}
                    onLimitChange={handleLimitChange}
                />
            </div>
        </div>
    );
}