"use client";

import { useState } from "react";
import { FileText, X } from "lucide-react";
import type { EmployeeFormValues, FormErrors, SetField } from "@/lib/validators/employee";

interface AttachmentSectionProps {
    values: EmployeeFormValues;
    errors: FormErrors;
    setField: SetField;
}

export default function AttachmentSection({ values, errors, setField }: AttachmentSectionProps) {
    const [dragging, setDragging] = useState(false);

    const addFiles = (list: FileList | null) => {
        if (!list || list.length === 0) return;
        setField("giayTo", [...values.giayTo, ...Array.from(list)]);
    };

    const removeFile = (index: number) => {
        setField("giayTo", values.giayTo.filter((_, i) => i !== index));
    };

    return (
        <section className="rounded-xl bg-white p-4 md:p-6">
            <h2 className="mb-1 font-semibold">Giấy tờ đính kèm</h2>
            <p className="mb-3 text-sm text-gray-600">Tải bản scan giấy tờ</p>

            <label
                onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                onDragLeave={() => setDragging(false)}
                onDrop={(e) => { e.preventDefault(); setDragging(false); addFiles(e.dataTransfer.files); }}
                className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed py-10 text-center transition-colors ${
                    dragging ? "border-gray-500 bg-gray-50" : errors.giayTo ? "border-red-400" : "border-gray-300"
                }`}
            >
                <span className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm">Tải lên</span>
                <span className="text-xs text-gray-500">PDF, JPG, JPEG, PNG</span>
                <input
                    type="file"
                    multiple
                    accept=".pdf,.jpg,.jpeg,.png"
                    className="hidden"
                    onChange={(e) => {
                        addFiles(e.target.files);
                        e.target.value = ""; // cho phép chọn lại cùng 1 file
                    }}
                />
            </label>

            {errors.giayTo && <p className="mt-1 text-xs text-red-500">{errors.giayTo}</p>}

            {values.giayTo.length > 0 && (
                <ul className="mt-3 space-y-2">
                    {values.giayTo.map((file, index) => (
                        <li key={`${file.name}-${index}`} className="flex items-center justify-between rounded-lg bg-gray-50 px-3 py-2 text-sm">
                            <span className="flex min-w-0 items-center gap-2">
                                <FileText size={16} className="shrink-0 text-gray-500" />
                                <span className="truncate">{file.name}</span>
                                <span className="shrink-0 text-xs text-gray-400">
                                    {(file.size / 1024 / 1024).toFixed(2)} MB
                                </span>
                            </span>
                            <button type="button" aria-label={`Xoá ${file.name}`} onClick={() => removeFile(index)}>
                                <X size={16} />
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}