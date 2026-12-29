import { Column, DataType, Model, Table } from 'sequelize-typescript';

@Table({
  tableName: 'departments',
  createdAt: 'created_at',
  updatedAt: 'updated_at',
})
export class Department extends Model {
  @Column({ type: DataType.STRING(150), allowNull: false, unique: true })
  declare name: string;
}