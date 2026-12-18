"use client";

import EmployeeToolbar from "./employeeToolbar";
import EmployeePagination from "./employeePagination";
import { mockEmployees } from '@/data/employees';
import { useState } from "react";


export default function EmployeeTable() {
    const renderStatusBadge = (status: string) => {
        switch (status) {
            case "Đang làm việc":
                return (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                        <svg className="w-4 h-4 text-green-600 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                            
                        </svg>
                        {status}
                    </span>
                );
            case "Đã nghỉ việc":
                return (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700">
                        <svg className="w-4 h-4 text-red-600 shrink-0" viewBox="0 0 20 20" fill="currentColor">

                        </svg>
                        {status}
                    </span>
                );
            default:
                return(
                    <span>
                        {status}
                    </span>
                )
        }
    };

    const [currentPage, setCurrentPage] = useState(1);
    const[limit, setLimit] = useState(10);

    const totalPage = Math.ceil(mockEmployees.length / limit)

    const paginatedEmployee =  mockEmployees.slice(
        (currentPage - 1) * limit,
        currentPage * limit
    )
    return (
        <div className="w-full overflow-x-auto">        
            <div className="border-d border-gray-200 border-b-2">
                <EmployeeToolbar />
            </div>
            <table className="w-full text-sm text-left ">
                <thead className="bg-gray-50 text-gray-500 border-d border-gray-200 border-b-4">
                    <tr>
                        <th className="px-6 py-3 text-black font-medium">STT</th>
                        <th className="px-6 py-3 text-black font-medium">Họ tên</th>
                        <th className="px-6 py-3 text-black font-medium">Mã nhân viên</th>
                        <th className="px-6 py-3 text-black font-medium">Email</th>
                        <th className="px-6 py-3 text-black font-medium">Số điện thoại</th>
                        <th className="px-6 py-3 text-black font-medium">Giới tính</th>
                        <th className="px-6 py-3 text-black font-medium">Phòng ban</th>
                        <th className="px-6 py-3 text-black font-medium">Trạng thái</th>
                    </tr>
                </thead>
                <tbody>
                    {paginatedEmployee.map((emp,index) => (
                        <tr 
                            key={emp.maNhanVien}
                            className="border-d border-gray-200 border-b-2 bg-white "
                        >
                            <td className="px-6 py-3 text-black font-medium">{emp.stt}</td>
                            <td className="px-6 py-3 text-black font-medium">{emp.hoTen}</td>
                            <td className="px-6 py-3 text-black font-medium">{emp.maNhanVien}</td>
                            <td className="px-6 py-3 text-black font-medium">{emp.email}</td>
                            <td className="px-6 py-3 text-black font-medium">{emp.soDienThoai}</td>
                            <td className="px-6 py-3 text-black font-medium">{emp.gioiTinh}</td>
                            <td className="px-6 py-3 text-black font-medium">{emp.phongBan}</td>
                            {/* <td className="px-6 py-3 text-black font-medium">{emp.trangThai}</td> */}
                            <td className="px-6 py-3 whitespace-nowrap">
                                {renderStatusBadge(emp.trangThai)}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <EmployeePagination
                limit={limit}
                onLimitChange={(newLimit) => {
                    setLimit(newLimit);
                    setCurrentPage(1);
                }}
                currentPage={currentPage}
                totalItems={mockEmployees.length}
                onPageChange={(newPage) => setCurrentPage(newPage)}
            />

        </div>
    );
}