import type { Employee } from "@/data/employees";

interface EmployeeStatsProps {
    employees: Employee[];
    value: string;
    onChange: (status: string) => void;
}

export default function EmployeeStats({ employees, value, onChange }: EmployeeStatsProps) {
    const stats = [
        { title: "Tất cả", value: employees.length },
        { title: "Đang làm việc", value: employees.filter((e) => e.trangThai === "Đang làm việc").length },
        { title: "Đã nghỉ việc", value: employees.filter((e) => e.trangThai === "Đã nghỉ việc").length },
    ];

    return (
        <div className="w-full bg-white border border-gray-200 rounded-xl">
            <div className="grid grid-cols-1 sm:grid-cols-3">
                {stats.map((item, index) => (
                    <div
                        key={item.title}
                        className={`p-2 ${
                            index !== stats.length - 1 ? "border-b sm:border-b-0 sm:border-r border-gray-200" : ""
                        }`}
                    >
                        <button
                            onClick={() => onChange(item.title)}
                            className={`w-full rounded-lg px-2 py-2 flex flex-col items-start justify-center gap-1 transition-colors ${
                                value === item.title
                                    ? "bg-[#E7E7E7] text-black"
                                    : "bg-white text-black hover:bg-gray-50"
                            }`}
                        >
                            <span className="font-medium px-2">{item.title}</span>
                            <span className="font-semibold text-lg px-2">{item.value}</span>
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}