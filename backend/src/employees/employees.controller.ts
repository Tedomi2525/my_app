import { Body, Controller, Param, Patch, Post } from '@nestjs/common';
import { CreateEmployeeDto } from './dto/create-employee.dto.js';
import { UpdateEmployeeDto } from './dto/update-employee.dto.js';
import { EmployeeService } from './employees.service.js';

@Controller('employees')
export class EmployeeController{
    constructor (private readonly employeesService: EmployeeService) {}

    @Post()
    create(@Body() dto: CreateEmployeeDto) {
        return this.employeesService.create(dto);
    }

    @Patch(':maNhanVien')
    update(
        @Param('maNhanVien') maNhanVien: string,
        @Body() dto: UpdateEmployeeDto,
    )   {
        return this.employeesService.update(maNhanVien, dto);
    }
}

