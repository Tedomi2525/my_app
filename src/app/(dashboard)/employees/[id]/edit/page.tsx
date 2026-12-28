import { Suspense } from "react";
import { notFound } from "next/navigation";
import EmployeeForm from "@/components/Employees/form/employeeForm";
import type { Employee } from "@/data/employees";
import type { EmployeeFormValues } from "@/lib/validators/employee";
import { fetchEmployeeByCode } from "@/lib/graphql";

function toFormValues(emp: Employee): Partial<EmployeeFormValues> {
    return {
        hoDem: emp.hoDem,
        ten: emp.ten,
        ngaySinh: emp.ngaySinh,
        gioiTinh: emp.gioiTinh,
        ngayBatDau: emp.ngayBatDau,
        maNhanVien: emp.maNhanVien,
        capHoc: emp.capHoc,
        soDienThoai: emp.soDienThoai,
        diaChi: emp.diaChi,
        phongBan: emp.phongBan,
        email: emp.email,
        vaiTro: emp.vaiTro,
        trangThai: emp.trangThai,
    };
}

async function EditEmployeeContent({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const employee = await fetchEmployeeByCode(id);
    if (!employee) notFound();

    return <EmployeeForm mode="edit" initialData={toFormValues(employee)} />;
}

export default function EditEmployeePage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    return (
        <Suspense fallback={<div className="p-4 text-sm text-gray-500">Đang tải...</div>}>
            <EditEmployeeContent params={params} />
        </Suspense>
    );
}
