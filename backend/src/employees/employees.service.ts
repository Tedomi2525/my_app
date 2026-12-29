import {
    BadRequestException,
    ConflictException,
    Injectable,
    NotFoundException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/sequelize';
import { Op } from 'sequelize';
import { Sequelize } from 'sequelize-typescript';
import { CreateEmployeeDto } from './dto/create-employee.dto.js';
import { UpdateEmployeeDto } from './dto/update-employee.dto.js';
import { Department } from './models/department.model.js';
import { EmployeeDepartment } from './models/employee-department.model.js';
import { Employee } from './models/employee.model.js';

@Injectable()
export class EmployeeService{
    constructor(
        private readonly sequelize: Sequelize,
        @InjectModel(Employee) private readonly employeeModel: typeof Employee,
        @InjectModel(Department) private readonly deptModel: typeof Employee,
        @InjectModel(EmployeeDepartment) private readonly empDeptModel: typeof EmployeeDepartment,
    ){}

    async create(dto: CreateEmployeeDto){
        const existed = await this.employeeModel.findOne({
            where:{
                [Op.or]:[
                    { ma_nhan_vien: dto.maNhanVien.trim()},
                    { email: dto.email.trim()},
                ],
            },
        });
        if (existed) {
            throw new ConflictException('Mã nhân viên hoặc Email đã tồn tại');
        }

        const departments = await this.deptModel.findAll({
            where: { name: dto.phongBan },
        });
        if (departments.length !== dto.phongBan.length) {
            throw new BadRequestException('Có phòng ban không tồn tại trong hệ thống');
        }

        return this.sequelize.transaction(async (transaction) => {
        const emp = await this.employeeModel.create(
            {
            ma_nhan_vien: dto.maNhanVien.trim(),
            ho_dem: dto.hoDem.trim(),
            ten: dto.ten.trim(),
            ngay_sinh: dto.ngaySinh ?? null,
            gioi_tinh: dto.gioiTinh,
            ngay_bat_dau: dto.ngayBatDau,
            cap_hoc: dto.capHoc,
            so_dien_thoai: dto.soDienThoai.trim(),
            dia_chi: dto.diaChi?.trim() ?? null,
            email: dto.email.trim(),
            vai_tro: dto.vaiTro ?? null,
            trang_thai: dto.trangThai ?? 'Đang làm việc',
            },
            { transaction },
        );

        await this.empDeptModel.bulkCreate(
            departments.map((d) => ({
            employee_id: emp.id,
            department_id: d.id,
            })),
            { transaction },
        );

        return emp;
        });
    }

    async update(maNhanVien: string, dto: UpdateEmployeeDto) {
    const emp = await this.employeeModel.findOne({
        where: { ma_nhan_vien: maNhanVien },
    });
    if (!emp) throw new NotFoundException('Không tìm thấy nhân viên');

    if (dto.email && dto.email.trim() !== emp.email) {
        const dupEmail = await this.employeeModel.findOne({
            where: { email: dto.email.trim() },
        });
        if (dupEmail) throw new ConflictException('Email này đã được sử dụng');
    }

    return this.sequelize.transaction(async (transaction) => {
        await emp.update(
            {
                ...(dto.hoDem !== undefined && { ho_dem: dto.hoDem.trim() }),
                ...(dto.ten !== undefined && { ten: dto.ten.trim() }),
                ...(dto.ngaySinh !== undefined && { ngay_sinh: dto.ngaySinh ?? null }),
                ...(dto.gioiTinh !== undefined && { gioi_tinh: dto.gioiTinh }),
                ...(dto.ngayBatDau !== undefined && { ngay_bat_dau: dto.ngayBatDau }),
                ...(dto.capHoc !== undefined && { cap_hoc: dto.capHoc }),
                ...(dto.soDienThoai !== undefined && { so_dien_thoai: dto.soDienThoai.trim() }),
                ...(dto.diaChi !== undefined && { dia_chi: dto.diaChi?.trim() ?? null }),
                ...(dto.email !== undefined && { email: dto.email.trim() }),
                ...(dto.vaiTro !== undefined && { vai_tro: dto.vaiTro ?? null }),
                ...(dto.trangThai !== undefined && { trang_thai: dto.trangThai }),
            },
            { transaction },
        );

        if (dto.phongBan) {
            const departments = await this.deptModel.findAll({
                where: { name: dto.phongBan },
            });
            if (departments.length !== dto.phongBan.length) {
                throw new BadRequestException('Có phòng ban không tồn tại');
            }
            await this.empDeptModel.destroy({
                where: { employee_id: emp.id },
                transaction,
            });
            await this.empDeptModel.bulkCreate(
                departments.map((d) => ({
                    employee_id: emp.id,
                    department_id: d.id,
                })),
                { transaction },
            );
        }
            return emp;
        });
    }
}   