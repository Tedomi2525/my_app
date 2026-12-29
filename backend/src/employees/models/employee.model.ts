import { BelongsToMany, Column, DataType, Model, Table } from 'sequelize-typescript';
import { Department } from './department.model.js';
import { EmployeeDepartment } from './employee-department.model.js';

@Table({
  tableName: 'employees',
  createdAt: 'created_at',
  updatedAt: 'updated_at',
})
export class Employee extends Model {
  @Column({ type: DataType.STRING(50), allowNull: false, unique: true })
  declare ma_nhan_vien: string;

  @Column({ type: DataType.STRING(100), allowNull: false })
  declare ho_dem: string;

  @Column({ type: DataType.STRING(50), allowNull: false })
  declare ten: string;

  @Column({ type: DataType.DATEONLY, allowNull: true })
  declare ngay_sinh: string | null;

  @Column({ type: DataType.STRING(10), allowNull: false })
  declare gioi_tinh: string;

  @Column({ type: DataType.DATEONLY, allowNull: false })
  declare ngay_bat_dau: string;

  @Column({ type: DataType.STRING(50), allowNull: false })
  declare cap_hoc: string;

  @Column({ type: DataType.STRING(20), allowNull: false })
  declare so_dien_thoai: string;

  @Column({ type: DataType.STRING(255), allowNull: true })
  declare dia_chi: string | null;

  @Column({ type: DataType.STRING(150), allowNull: false, unique: true })
  declare email: string;

  @Column({ type: DataType.STRING(50), allowNull: true })
  declare vai_tro: string | null;

  @Column({ type: DataType.STRING(50), allowNull: false, defaultValue: 'Đang làm việc' })
  declare trang_thai: string;

  @BelongsToMany(() => Department, () => EmployeeDepartment)
  declare departments?: Department[];
}