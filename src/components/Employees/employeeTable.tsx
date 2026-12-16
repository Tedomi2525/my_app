import EmployeeToolbar from "./employeeToolbar";
import EmployeePagination from "./employeePagination";
import { mockEmployees } from '@/data/employees';
export default function EmployeeTable() {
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
                    {mockEmployees.map((emp) => (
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
                            <td className="px-6 py-3 text-black font-medium">{emp.trangThai}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <EmployeePagination />
        </div>
    );
}