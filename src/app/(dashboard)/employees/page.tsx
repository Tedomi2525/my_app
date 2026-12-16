import EmployeeList from "@/components/Employees/employeeList";
import Link from "next/link";

export default function EmployeesPage() {
    return (
        <div className="p-4 rounded bg-[#F3F3F3] ">
            <div className="flex justify-between items-center mb-4">
                <h1 className="text-xl font-bold">Danh sách nhân viên </h1>
                <div className="flex gap-2">
                    <button className="bg-[#E7E7E7] text-black px-4 py-2 rounded-lg">
                        Tải lên 
                    </button>
                <Link href="/employees/create">
                    <button className="bg-[#303030] text-white px-4 py-2 rounded-lg">
                        Thêm mới
                    </button>
                </Link>
                </div>
            </div>
            <EmployeeList />
        </div>
    );
}