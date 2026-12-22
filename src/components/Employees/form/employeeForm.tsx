"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import ProfileSection from "./profileSection";
import AccountSection from "./accountSection";
import AttachmentSection from "./attachmentSection";
import {
    emptyEmployee,
    validateEmployee,
    type EmployeeFormValues,
    type FormErrors,
    type FormMode,
    type SetField,
} from "@/lib/validators/employee";

interface EmployeeFormProps {
    mode?: FormMode;
    initialData?: Partial<EmployeeFormValues>;
}

export default function EmployeeForm({ mode = "create", initialData }: EmployeeFormProps) {
    const router = useRouter();
    const isEdit = mode === "edit";
    const startValues: EmployeeFormValues = { ...emptyEmployee, ...initialData };

    const [values, setValues] = useState<EmployeeFormValues>(startValues);
    const [errors, setErrors] = useState<FormErrors>({});

    // Sửa 1 ô -> cập nhật giá trị + xoá lỗi của ô đó
    const setField: SetField = (field, value) => {
        setValues((prev) => ({ ...prev, [field]: value }));
        setErrors((prev) => ({ ...prev, [field]: undefined }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const newErrors = validateEmployee(values);
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }
        // TODO: gọi API thêm mới / cập nhật
        console.log(isEdit ? "Cập nhật" : "Thêm mới", values);
        router.push("/employees");
    };

    const handleReset = () => {
        setValues(startValues);
        setErrors({});
    };

    const handleDelete = () => {
        if (!window.confirm("Bạn có chắc muốn xoá nhân viên này?")) return;
        // TODO: gọi API xoá
        console.log("Xoá", values.maNhanVien);
        router.push("/employees");
    };

    return (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {/* Tiêu đề */}
            <div className="flex items-center gap-2">
                <Link href="/employees" aria-label="Quay lại" className="rounded-lg p-1 hover:bg-gray-200">
                    <ArrowLeft size={20} />
                </Link>
                <h1 className="text-lg font-semibold">
                    {isEdit ? "Chỉnh sửa nhân viên" : "Thêm mới nhân viên"}
                </h1>
            </div>

            {/* Nội dung: 1 cột trên mobile, 2/3 + 1/3 trên desktop */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                <div className="space-y-4 lg:col-span-2">
                    <ProfileSection values={values} errors={errors} setField={setField} mode={mode} />
                    <AttachmentSection values={values} errors={errors} setField={setField} />
                </div>
                <AccountSection values={values} errors={errors} setField={setField} mode={mode} />
            </div>

            {/* Nút */}
            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
                {isEdit ? (
                    <button
                        type="button"
                        onClick={handleDelete}
                        className="rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700"
                    >
                        Xoá bản ghi
                    </button>
                ) : (
                    <span />
                )}

                <div className="flex justify-end gap-2">
                    {isEdit ? (
                        <button
                            type="button"
                            onClick={handleReset}
                            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm hover:bg-gray-50"
                        >
                            Huỷ thay đổi
                        </button>
                    ) : (
                        <Link
                            href="/employees"
                            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm hover:bg-gray-50"
                        >
                            Huỷ
                        </Link>
                    )}
                    <button
                        type="submit"
                        className="rounded-lg bg-[#303030] px-4 py-2 text-sm text-white hover:bg-black"
                    >
                        {isEdit ? "Cập nhật" : "Thêm mới"}
                    </button>
                </div>
            </div>
        </form>
    );
}