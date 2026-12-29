"use client";

import { useRouter } from "next/navigation";
import EmployeeToolbar from "./employeeToolbar";
import EmployeePagination from "./employeePagination";
import type { Employee } from "@/data/employees";
import type { SortOrder } from "./employeeList";

interface EmployeeTableProps {
    employees: Employee[];
    sort: SortOrder;
    onSortChange: (sort: SortOrder) => void;
    currentPage: number;
    onPageChange: (page: number) => void;
    limit: number;
    onLimitChange: (limit: number) => void;
}

const renderStatusBadge = (status: string) => {
    if (status === "Đang làm việc")
        return (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                {status}
            </span>
        );
    if (status === "Đã nghỉ việc")
        return (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700">
                {status}
            </span>
        );
    return <span>{status}</span>;
};

const formatDate = (iso: string) => {
    const [y, m, d] = iso.split("-");
    return d && m && y ? `${d}/${m}/${y}` : iso;
};

const headers = ["STT", "Họ tên", "Mã nhân viên", "Email", "Số điện thoại", "Giới tính", "Phòng ban", "Ngày tạo", "Trạng thái"];

export default function EmployeeTable({
    employees,
    sort,
    onSortChange,
    currentPage,
    onPageChange,
    limit,
    onLimitChange,
}: EmployeeTableProps) {
    const router = useRouter();
    const startIndex = (currentPage - 1) * limit;
    const pageEmployees = employees.slice(startIndex, startIndex + limit);
    const goToEdit = (id: string) => router.push(`/employees/${id}/edit`);

    return (
        <div className="w-full">
            <div className="border-b-2 border-gray-200">
                <EmployeeToolbar sort={sort} onSortChange={onSortChange} />
            </div>

            <div className="md:hidden divide-y divide-gray-200 bg-white">
                {pageEmployees.length === 0 ? (
                    <div className="px-4 py-8 text-center text-sm text-gray-500">
                        Không có nhân viên nào
                    </div>
                ) : (
                    pageEmployees.map((emp, index) => (
                        <div
                            key={emp.maNhanVien}
                            onClick={() => goToEdit(emp.maNhanVien)}
                            className="p-3 space-y-1.5 text-sm hover:bg-gray-50 cursor-pointer"
                        >
                            <div className="flex items-start justify-between gap-2">
                                <div>
                                    <span className="text-xs text-gray-400 mr-1.5">#{startIndex + index + 1}</span>
                                    <span className="font-semibold text-black">{emp.hoDem} {emp.ten}</span>
                                </div>
                                {renderStatusBadge(emp.trangThai)}
                            </div>
                            <div className="text-xs text-gray-600">
                                {emp.maNhanVien} · {emp.gioiTinh} · {emp.phongBan.join(", ")}
                            </div>
                            <div className="text-xs text-gray-500 break-all">
                                {emp.soDienThoai} · {emp.email} · Tạo: {formatDate(emp.ngayBatDau)}
                            </div>
                        </div>
                    ))
                )}
            </div>

            <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50 border-b-4 border-gray-200">
                        <tr>
                            {headers.map((h) => (
                                <th key={h} className="px-3 py-2 lg:px-6 lg:py-3 text-black font-medium whitespace-nowrap">{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {pageEmployees.length === 0 ? (
                            <tr className="bg-white">
                                <td colSpan={headers.length} className="px-6 py-8 text-center text-gray-500">
                                    Không có nhân viên nào
                                </td>
                            </tr>
                        ) : (
                            pageEmployees.map((emp, index) => (
                                <tr
                                    key={emp.maNhanVien}
                                    onClick={() => goToEdit(emp.maNhanVien)}
                                    className="border-b-2 border-gray-200 bg-white hover:bg-gray-50 cursor-pointer"
                                >
                                    <td className="px-3 py-2 lg:px-6 lg:py-3 text-black font-medium whitespace-nowrap">{startIndex + index + 1}</td>
                                    <td className="px-3 py-2 lg:px-6 lg:py-3 text-black font-medium whitespace-nowrap">{emp.hoDem} {emp.ten}</td>
                                    <td className="px-3 py-2 lg:px-6 lg:py-3 text-black font-medium whitespace-nowrap">{emp.maNhanVien}</td>
                                    <td className="px-3 py-2 lg:px-6 lg:py-3 text-black font-medium whitespace-nowrap">{emp.email}</td>
                                    <td className="px-3 py-2 lg:px-6 lg:py-3 text-black font-medium whitespace-nowrap">{emp.soDienThoai}</td>
                                    <td className="px-3 py-2 lg:px-6 lg:py-3 text-black font-medium whitespace-nowrap">{emp.gioiTinh}</td>
                                    <td className="px-3 py-2 lg:px-6 lg:py-3 text-black font-medium whitespace-nowrap">{emp.phongBan.join(", ")}</td>
                                    <td className="px-3 py-2 lg:px-6 lg:py-3 text-black font-medium whitespace-nowrap">{formatDate(emp.ngayBatDau)}</td>
                                    <td className="px-3 py-2 lg:px-6 lg:py-3 whitespace-nowrap">{renderStatusBadge(emp.trangThai)}</td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            <EmployeePagination
                limit={limit}
                onLimitChange={onLimitChange}
                currentPage={currentPage}
                totalItems={employees.length}
                onPageChange={onPageChange}
            />
        </div>
    );
}