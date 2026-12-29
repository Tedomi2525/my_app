import { Transform } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsDateString,
  IsEmail,
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
} from 'class-validator';

const emptyToUndefined = ({ value }: { value: unknown }) =>
  typeof value === 'string' && value.trim() === '' ? undefined : value;

export class CreateEmployeeDto {
  @IsString()
  @IsNotEmpty({ message: 'Mã nhân viên không được để trống' })
  maNhanVien: string;

  @IsString()
  @IsNotEmpty({ message: 'Họ và tên đệm không được để trống' })
  hoDem: string;

  @IsString()
  @IsNotEmpty({ message: 'Tên không được để trống' })
  ten: string;

  @Transform(emptyToUndefined)
  @IsOptional()
  @IsDateString({}, { message: 'Ngày sinh phải đúng định dạng yyyy-mm-dd' })
  ngaySinh?: string;

  @IsIn(['Nam', 'Nữ'], { message: 'Giới tính phải là Nam hoặc Nữ' })
  gioiTinh: 'Nam' | 'Nữ';

  @IsDateString({}, { message: 'Ngày bắt đầu phải đúng định dạng yyyy-mm-dd' })
  ngayBatDau: string;

  @IsString()
  @IsNotEmpty({ message: 'Vui lòng chọn cấp học' })
  capHoc: string;

  @Matches(/^(0|\+84)(3|5|7|8|9)\d{8}$/, { message: 'Số điện thoại không hợp lệ' })
  soDienThoai: string;

  @Transform(emptyToUndefined)
  @IsOptional()
  @IsString()
  diaChi?: string;

  @IsArray()
  @ArrayMinSize(1, { message: 'Phải chọn ít nhất 1 phòng ban' })
  @IsString({ each: true })
  phongBan: string[];

  @IsEmail({}, { message: 'Email không đúng định dạng' })
  email: string;

  @Transform(emptyToUndefined)
  @IsOptional()
  @IsString()
  vaiTro?: string;

  @IsOptional()
  @IsIn(['Đang làm việc', 'Đã nghỉ việc'])
  trangThai?: 'Đang làm việc' | 'Đã nghỉ việc';
}