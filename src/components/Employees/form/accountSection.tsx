"use client";

import FormField, { inputCLs } from "./formField";
import {
    TRANG_THAI,
    VAI_TRO,
    type EmployeeFormValues,
    type FormErrors,
    type FormMode,
    type SetField,
} from "@/lib/validators/employee";

interface AccountSectionProps {
    values: EmployeeFormValues;
    errors: FormErrors;
    setField: SetField;
    mode: FormMode;
}

const cardCls = "rounded-xl bg-white p-4 md:p-6";

export default function AccountSection({ values, errors, setField, mode }: AccountSectionProps) {
    return (
        <div className="space-y-4">
            {/* Chỉ màn edit mới có trạng thái làm việc */}
            {mode === "edit" && (
                <section className={cardCls}>
                    <h2 className="mb-4 font-semibold">Trạng thái làm việc</h2>
                    <select
                        aria-label="Trạng thái làm việc"
                        value={values.trangThai}
                        onChange={(e) => setField("trangThai", e.target.value as EmployeeFormValues["trangThai"])}
                        className={inputCLs()}
                    >
                        {TRANG_THAI.map((t) => (
                            <option key={t} value={t}>{t}</option>
                        ))}
                    </select>
                </section>
            )}

            <section className={cardCls}>
                <h2 className="mb-4 font-semibold">Tài khoản đăng nhập SSO</h2>
                <FormField label="Email" htmlFor="email" error={errors.email} required>
                    <input
                        id="email"
                        type="email"
                        value={values.email}
                        onChange={(e) => setField("email", e.target.value)}
                        className={inputCLs(errors.email)}
                    />
                </FormField>
            </section>

            <section className={cardCls}>
                <h2 className="mb-4 font-semibold">Vai trò khác</h2>
                <FormField label="Vai trò" htmlFor="vaiTro">
                    <select
                        id="vaiTro"
                        value={values.vaiTro}
                        onChange={(e) => setField("vaiTro", e.target.value)}
                        className={inputCLs()}
                    >
                        <option value="">Vui lòng chọn</option>
                        {VAI_TRO.map((v) => (
                            <option key={v} value={v}>{v}</option>
                        ))}
                    </select>
                </FormField>
            </section>
        </div>
    );
}