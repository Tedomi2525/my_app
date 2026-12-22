"use client";

import { useState } from "react";
import { Calendar, User, X } from "lucide-react";
import FormField, { inputCLs } from "./formField";
import {
    CAP_HOC,
    PHONG_BAN,
    type EmployeeFormValues,
    type FormErrors,
    type FormMode,
    type SetField,
} from "@/lib/validators/employee";

interface ProfileSectionProps {
    values: EmployeeFormValues;
    errors: FormErrors;
    setField: SetField;
    mode: FormMode;
}

export default function ProfileSection({ values, errors, setField, mode }: ProfileSectionProps) {
    const [avatarUrl, setAvatarUrl] = useState<string | null>(null);

    const handleAvatarChange = (file: File | null) => {
        if (avatarUrl) URL.revokeObjectURL(avatarUrl);
        setAvatarUrl(file ? URL.createObjectURL(file) : null);
        setField("avatar", file);
    };

    const remainingPhongBan = PHONG_BAN.filter((p) => !values.phongBan.includes(p));

    const dateInputCls = (error?: string) =>
        `${inputCLs(error)} pl-9 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0`;

    return (
        <section className="rounded-xl bg-white p-4 md:p-6">
            <h2 className="mb-4 font-semibold">Hồ sơ nhân viên</h2>

            {/* Avatar */}
            <div className="mb-4 flex items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-full bg-gray-200">
                    {avatarUrl ? (
                        <img src={avatarUrl} alt="Ảnh đại diện" className="h-full w-full object-cover" />
                    ) : (
                        <User className="text-gray-500" />
                    )}
                </div>
                <label className="cursor-pointer rounded-lg border border-gray-300 px-3 py-1.5 text-sm hover:bg-gray-50">
                    Tải ảnh lên
                    <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleAvatarChange(e.target.files?.[0] ?? null)}
                    />
                </label>
                {errors.avatar && <p className="text-xs text-red-500">{errors.avatar}</p>}
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <FormField label="Họ và tên đệm" htmlFor="hoDem" error={errors.hoDem} required>
                    <input
                        id="hoDem"
                        value={values.hoDem}
                        onChange={(e) => setField("hoDem", e.target.value)}
                        className={inputCLs(errors.hoDem)}
                    />
                </FormField>

                <FormField label="Tên" htmlFor="ten" error={errors.ten} required>
                    <input
                        id="ten"
                        value={values.ten}
                        onChange={(e) => setField("ten", e.target.value)}
                        className={inputCLs(errors.ten)}
                    />
                </FormField>

                <FormField label="Ngày sinh" htmlFor="ngaySinh" error={errors.ngaySinh}>
                    <div className="relative flex items-center">
                        <Calendar size={16} className="pointer-events-none absolute left-3 text-gray-500" />
                        <input
                            id="ngaySinh"
                            type="date"
                            value={values.ngaySinh}
                            onChange={(e) => setField("ngaySinh", e.target.value)}
                            className={dateInputCls(errors.ngaySinh)}
                        />
                    </div>
                </FormField>

                <FormField label="Giới tính" htmlFor="gioiTinh">
                    <select
                        id="gioiTinh"
                        value={values.gioiTinh}
                        onChange={(e) => setField("gioiTinh", e.target.value as EmployeeFormValues["gioiTinh"])}
                        className={inputCLs()}
                    >
                        <option value="Nam">Nam</option>
                        <option value="Nữ">Nữ</option>
                    </select>
                </FormField>

                <FormField label="Ngày bắt đầu làm việc" htmlFor="ngayBatDau" error={errors.ngayBatDau} required>
                    <div className="relative flex items-center">
                        <Calendar size={16} className="pointer-events-none absolute left-3 text-gray-500" />
                        <input
                            id="ngayBatDau"
                            type="date"
                            value={values.ngayBatDau}
                            onChange={(e) => setField("ngayBatDau", e.target.value)}
                            className={dateInputCls(errors.ngayBatDau)}
                        />
                    </div>
                </FormField>

                <FormField label="Mã nhân viên" htmlFor="maNhanVien" error={errors.maNhanVien} required>
                    <input
                        id="maNhanVien"
                        value={values.maNhanVien}
                        disabled={mode === "edit"}
                        onChange={(e) => setField("maNhanVien", e.target.value)}
                        className={inputCLs(errors.maNhanVien)}
                    />
                </FormField>

                <FormField label="Thuộc cấp" htmlFor="capHoc" error={errors.capHoc} required>
                    <select
                        id="capHoc"
                        value={values.capHoc}
                        onChange={(e) => setField("capHoc", e.target.value)}
                        className={inputCLs(errors.capHoc)}
                    >
                        <option value="">Vui lòng chọn</option>
                        {CAP_HOC.map((c) => (
                            <option key={c} value={c}>{c}</option>
                        ))}
                    </select>
                </FormField>

                <FormField label="Số điện thoại" htmlFor="soDienThoai" error={errors.soDienThoai} required>
                    <input
                        id="soDienThoai"
                        type="tel"
                        value={values.soDienThoai}
                        onChange={(e) => setField("soDienThoai", e.target.value)}
                        className={inputCLs(errors.soDienThoai)}
                    />
                </FormField>

                <FormField label="Địa chỉ" htmlFor="diaChi" className="md:col-span-2">
                    <input
                        id="diaChi"
                        value={values.diaChi}
                        onChange={(e) => setField("diaChi", e.target.value)}
                        className={inputCLs()}
                    />
                </FormField>

                <FormField label="Phòng ban" htmlFor="phongBan" error={errors.phongBan} required className="md:col-span-2">
                    <div className={`${inputCLs(errors.phongBan)} space-y-2`}>
                        {values.phongBan.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                                {values.phongBan.map((p) => (
                                    <span key={p} className="inline-flex items-center gap-1 rounded-md bg-gray-100 px-2 py-0.5 text-xs">
                                        {p}
                                        <button
                                            type="button"
                                            aria-label={`Bỏ ${p}`}
                                            onClick={() => setField("phongBan", values.phongBan.filter((x) => x !== p))}
                                        >
                                            <X size={12} />
                                        </button>
                                    </span>
                                ))}
                            </div>
                        )}
                        <select
                            id="phongBan"
                            value=""
                            onChange={(e) => e.target.value && setField("phongBan", [...values.phongBan, e.target.value])}
                            className="w-full bg-transparent text-sm text-gray-500 focus:outline-none"
                            disabled={remainingPhongBan.length === 0}
                        >
                            <option value="">Lựa chọn</option>
                            {remainingPhongBan.map((p) => (
                                <option key={p} value={p}>{p}</option>
                            ))}
                        </select>
                    </div>
                </FormField>
            </div>
        </section>
    );
}
