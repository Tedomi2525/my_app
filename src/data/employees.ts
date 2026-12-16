export interface Employee {
  stt: number;
  hoTen: string;
  maNhanVien: string;
  email: string;
  soDienThoai: string;
  gioiTinh: 'Nam' | 'Nữ';
  phongBan: string;
  trangThai: string;
}

export const mockEmployees: Employee[] =  
[
  {
    "stt": 1,
    "hoTen": "Nguyễn Văn An",
    "maNhanVien": "NV001",
    "email": "an.nv@company.vn",
    "soDienThoai": "0901234501",
    "gioiTinh": "Nam",
    "phongBan": "Phòng xe tự hành",
    "trangThai": "Đang làm việc"
  },
  {
    "stt": 2,
    "hoTen": "Trần Thị Bình",
    "maNhanVien": "NV002",
    "email": "binh.tt@company.vn",
    "soDienThoai": "0912345602",
    "gioiTinh": "Nữ",
    "phongBan": "Phòng dịch vụ",
    "trangThai": "Đang làm việc"
  },
  {
    "stt": 3,
    "hoTen": "Lê Hoàng Cường",
    "maNhanVien": "NV003",
    "email": "cuong.lh@company.vn",
    "soDienThoai": "0987654303",
    "gioiTinh": "Nam",
    "phongBan": "Phòng kinh doanh",
    "trangThai": "Đang làm việc"
  },
  {
    "stt": 4,
    "hoTen": "Phạm Minh Dung",
    "maNhanVien": "NV004",
    "email": "dung.pm@company.vn",
    "soDienThoai": "0934567804",
    "gioiTinh": "Nữ",
    "phongBan": "Phòng nghiên cứu giải pháp",
    "trangThai": "Đã nghỉ việc"
  },
  {
    "stt": 5,
    "hoTen": "Hoàng Đức Em",
    "maNhanVien": "NV005",
    "email": "em.hd@company.vn",
    "soDienThoai": "0978123405",
    "gioiTinh": "Nam",
    "phongBan": "Phòng xe tự hành",
    "trangThai": "Đang làm việc"
  },
  {
    "stt": 6,
    "hoTen": "Vũ Thu Giang",
    "maNhanVien": "NV006",
    "email": "giang.vt@company.vn",
    "soDienThoai": "0945678906",
    "gioiTinh": "Nữ",
    "phongBan": "Phòng xe tự hành",
    "trangThai": "Đang làm việc"
  },
  {
    "stt": 7,
    "hoTen": "Đặng Quốc Hùng",
    "maNhanVien": "NV007",
    "email": "hung.dq@company.vn",
    "soDienThoai": "0965432107",
    "gioiTinh": "Nam",
    "phongBan": "Phòng xe tự hành",
    "trangThai": " Đã nghỉ việc"
  },
  {
    "stt": 8,
    "hoTen": "Bùi Khánh Linh",
    "maNhanVien": "NV008",
    "email": "linh.bk@company.vn",
    "soDienThoai": "0923456708",
    "gioiTinh": "Nữ",
    "phongBan": "Phòng dịch vụ",
    "trangThai": "Đang làm việc"
  },
  {
    "stt": 9,
    "hoTen": "Đỗ Tuấn Minh",
    "maNhanVien": "NV009",
    "email": "minh.dt@company.vn",
    "soDienThoai": "0918273609",
    "gioiTinh": "Nam",
    "phongBan": "Phòng kinh doanh",
    "trangThai": "Đã nghỉ việc"
  },
  {
    "stt": 10,
    "hoTen": "Ngô Thị Ngọc",
    "maNhanVien": "NV010",
    "email": "ngoc.nt@company.vn",
    "soDienThoai": "0909876510",
    "gioiTinh": "Nữ",
    "phongBan": "Phòng nghiên cứu giải pháp",
    "trangThai": "Đang làm việc"
  },
  {
    "stt": 11,
    "hoTen": "Dương Văn Phúc",
    "maNhanVien": "NV011",
    "email": "phuc.dv@company.vn",
    "soDienThoai": "0903456711",
    "gioiTinh": "Nam",
    "phongBan": "Phòng xe tự hành",
    "trangThai": "Đang làm việc"
  },
  {
    "stt": 12,
    "hoTen": "Lý Phương Thảo",
    "maNhanVien": "NV012",
    "email": "thao.lp@company.vn",
    "soDienThoai": "0914567812",
    "gioiTinh": "Nữ",
    "phongBan": "Phòng xe tự hành",
    "trangThai": "Đang làm việc"
  },
  {
    "stt": 13,
    "hoTen": "Trịnh Quang Khải",
    "maNhanVien": "NV013",
    "email": "khai.tq@company.vn",
    "soDienThoai": "0982345613",
    "gioiTinh": "Nam",
    "phongBan": "Phòng kinh doanh",
    "trangThai": "Đang làm việc"
  },
  {
    "stt": 14,
    "hoTen": "Phan Thanh Mai",
    "maNhanVien": "NV014",
    "email": "mai.pt@company.vn",
    "soDienThoai": "0936789014",
    "gioiTinh": "Nữ",
    "phongBan": "Phòng nghiên cứu giải pháp",
    "trangThai": " Đã nghỉ việc"
  },
  {
    "stt": 15,
    "hoTen": "Võ Thành Nam",
    "maNhanVien": "NV015",
    "email": "nam.vt@company.vn",
    "soDienThoai": "0971234515",
    "gioiTinh": "Nam",
    "phongBan": "Phòng xe tự hành",
    "trangThai": "Đang làm việc"
  },
  {
    "stt": 16,
    "hoTen": "Đinh Ngọc Oanh",
    "maNhanVien": "NV016",
    "email": "oanh.dn@company.vn",
    "soDienThoai": "0948901216",
    "gioiTinh": "Nữ",
    "phongBan": "Phòng dịch vụ",
    "trangThai": "Đang làm việc"
  },
  {
    "stt": 17,
    "hoTen": "Hồ Hải Phong",
    "maNhanVien": "NV017",
    "email": "phong.hh@company.vn",
    "soDienThoai": "0963456717",
    "gioiTinh": "Nam",
    "phongBan": "Phòng kinh doanh",
    "trangThai": "Đang làm việc"
  },
  {
    "stt": 18,
    "hoTen": "Tạ Thu Quyên",
    "maNhanVien": "NV018",
    "email": "quyen.tt@company.vn",
    "soDienThoai": "0927890118",
    "gioiTinh": "Nữ",
    "phongBan": "Phòng xe tự hành",
    "trangThai": "Đã nghỉ việc"
  },
  {
    "stt": 19,
    "hoTen": "Mai Xuân Sơn",
    "maNhanVien": "NV019",
    "email": "son.mx@company.vn",
    "soDienThoai": "0915678919",
    "gioiTinh": "Nam",
    "phongBan": "Phòng xe tự hành",
    "trangThai": "Đang làm việc"
  },
  {
    "stt": 20,
    "hoTen": "Lương Minh Tâm",
    "maNhanVien": "NV020",
    "email": "tam.lm@company.vn",
    "soDienThoai": "0907654320",
    "gioiTinh": "Nữ",
    "phongBan": "Phòng nghiên cứu giải pháp",
    "trangThai": "Đang làm việc"
  }
]
