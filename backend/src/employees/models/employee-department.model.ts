import { Column, DataType, ForeignKey, Model, Table } from 'sequelize-typescript';
import { Employee } from './employee.model.js';
import { Department } from './department.model.js';

@Table({
  tableName: 'employee_departments',
  createdAt: 'created_at',
  updatedAt: false,
})
export class EmployeeDepartment extends Model {
  @ForeignKey(() => Employee)
  @Column({ type: DataType.INTEGER, allowNull: false })
  declare employee_id: number;

  @ForeignKey(() => Department)
  @Column({ type: DataType.INTEGER, allowNull: false })
  declare department_id: number;
}