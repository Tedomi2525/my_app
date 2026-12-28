import { Suspense } from "react";
import Link from "next/link";
import EmployeeList from "@/components/Employees/employeeList";
import { fetchAllEmployees } from "@/lib/graphql";

async function EmployeeListContent() {
    const employees = await fetchAllEmployees();
    return <EmployeeList initialEmployees={employees} />;
}

export default function EmployeesPage() {
    return (
        <div className="p-4 rounded bg-[#F3F3F3]">
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-center mb-4">
                <h1 className="text-xl font-bold">Danh sách nhân viên</h1>
                <div className="flex gap-2">
                    <button className="bg-[#E7E7E7] text-black px-4 py-2 rounded-lg">
                        Tải lên
                    </button>
                    <Link
                        href="/employees/create"
                        className="bg-[#303030] text-white px-4 py-2 rounded-lg"
                    >
                        Thêm mới
                    </Link>
                </div>
            </div>
            <Suspense fallback={<div className="p-4 text-sm text-gray-500">Đang tải danh sách...</div>}>
                <EmployeeListContent />
            </Suspense>
        </div>
    );
}
    