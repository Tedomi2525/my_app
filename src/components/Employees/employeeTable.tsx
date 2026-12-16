import EmployeeToolbar from "./employeeToolbar";
import EmployeePagination from "./employeePagination";
export default function EmployeeTable() {
    return (
        <div className="w-full overflow-x-auto">
            <EmployeeToolbar />
            <table className="w-full text-sm text-left border-d border-gray-200 border-b-4">
                <thead className="bg-gray-50 text-gray-500">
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
                {/* <tbody className="bg-white">
                    <tr className="border-b">
                        <td className="px-6 py-4">John Doe</td>
                        <td className="px-6 py-4">Software Engineer</td>
                        <td className="px-6 py-4">Engineering</td>
                    </tr>
                </tbody> */}
            </table>
            <EmployeePagination />
        </div>
    );
}