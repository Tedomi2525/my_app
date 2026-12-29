export type FormMode = "create" | "edit"

export interface EmployeeFormValues{
    avatar : File | null;
    hoDem : string;
    ten: string
    ngaySinh: string;
    gioiTinh: "Nam" | "Nữ";
    ngayBatDau: string;
    maNhanVien: string;
    capHoc: string;
    soDienThoai: string;
    diaChi: string;
    phongBan: string[];
    email: string;
    vaiTro: string;
    trangThai: "Đang làm việc" | "Đã nghỉ việc";
    giayTo: File[];
}

export type FormErrors =  Partial<Record<keyof EmployeeFormValues, string>>;

export type SetField = <K extends keyof EmployeeFormValues>(
    field: K,
    value: EmployeeFormValues[K]
) => void;

export const emptyEmployee: EmployeeFormValues = {
    avatar: null,
    hoDem: "",
    ten: "",
    ngaySinh: "",
    gioiTinh: "Nam",
    ngayBatDau: "",
    maNhanVien: "",
    capHoc: "",
    soDienThoai: "",
    diaChi: "",
    phongBan: [],
    email: "",
    vaiTro: "",
    trangThai: "Đang làm việc",
    giayTo: [],
}

export const CAP_HOC = ["Mầm non", "Tiểu học", "THCS", "THPT"];
export const PHONG_BAN = [
    "Phòng dịch vụ",
    "Phòng nghiên cứu giải pháp",
    "Phòng xe tự hành",
    "Phòng kinh doanh",
];

export const VAI_TRO = ["Quản trị viên", "Quản lý", "Nhân viên"];
export const TRANG_THAI = ["Đang làm việc", "Đã nghỉ việc"] as const;

export const ACCEPTED_FILE_TYPES = ["application/pdf", "image/jpeg", "image/png"];
export const MAX_FILE_SIZE = 10 * 1024 *1024;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^(0|\+84)(3|5|7|8|9)\d{8}$/;

export function validateEmployee(v: EmployeeFormValues): FormErrors{
    const e: FormErrors = {};
    const today = new Date().toISOString().slice(0,10);

    if(!v.hoDem.trim()) e.hoDem = "Vui lòng nhập họ và tên đệm";
    if(!v.ten.trim()) e.ten = "Vui lòng nhập tên";

    if (v.ngaySinh && v.ngaySinh >= today) e.ngaySinh = "Ngày sinh phải trước hôm nay";

    if (!v.ngayBatDau) e.ngayBatDau = "Vui lòng chọn ngày bắt đầu làm việc";
    else if (v.ngaySinh && v.ngayBatDau <= v.ngaySinh)
        e.ngayBatDau = "Ngày bắt đầu phải sau ngày sinh";
     if (!v.maNhanVien.trim()) e.maNhanVien = "Vui lòng nhập mã nhân viên";
    if (!v.capHoc) e.capHoc = "Vui lòng chọn cấp";

    if (!v.soDienThoai.trim()) e.soDienThoai = "Vui lòng nhập số điện thoại";
    else if (!PHONE_REGEX.test(v.soDienThoai.trim()))
        e.soDienThoai = "Số điện thoại không hợp lệ";

    if (v.phongBan.length === 0) e.phongBan = "Vui lòng chọn ít nhất 1 phòng ban";

    if (!v.email.trim()) e.email = "Vui lòng nhập email";
    else if (!EMAIL_REGEX.test(v.email.trim())) e.email = "Email không đúng định dạng";

    if (v.avatar && !v.avatar.type.startsWith("image/"))
        e.avatar = "Ảnh đại diện phải là tệp ảnh";

    const badFile = v.giayTo.find(
        (f) => !ACCEPTED_FILE_TYPES.includes(f.type) || f.size > MAX_FILE_SIZE
    );
    if (badFile) e.giayTo = `Tệp "${badFile.name}" sai định dạng hoặc vượt quá 10MB`;

    return e;

}