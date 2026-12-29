"use strict";

const { mockEmployees } = require("../../src/data/employees.ts");

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    const uniqueDeptNames = [
      ...new Set(mockEmployees.flatMap((emp) => emp.phongBan)),
    ];

    const departments = await queryInterface.bulkInsert(
      "departments",
      uniqueDeptNames.map((name) => ({ name })),
      { returning: true }
    );

    const deptIdByName = Object.fromEntries(
      departments.map((d) => [d.name, d.id])
    );

    const employees = await queryInterface.bulkInsert(
      "employees",
      mockEmployees.map((emp) => ({
        ma_nhan_vien: emp.maNhanVien,
        ho_dem: emp.hoDem,
        ten: emp.ten,
        ngay_sinh: emp.ngaySinh,
        gioi_tinh: emp.gioiTinh,
        ngay_bat_dau: emp.ngayBatDau,
        cap_hoc: emp.capHoc,
        so_dien_thoai: emp.soDienThoai,
        dia_chi: emp.diaChi,
        email: emp.email,
        vai_tro: emp.vaiTro,
        trang_thai: emp.trangThai,
      })),
      { returning: true }
    );

    const empIdByCode = Object.fromEntries(
      employees.map((e) => [e.ma_nhan_vien, e.id])
    );

    const links = mockEmployees.flatMap((emp) =>
      emp.phongBan.map((deptName) => ({
        employee_id: empIdByCode[emp.maNhanVien],
        department_id: deptIdByName[deptName],
      }))
    );

    await queryInterface.bulkInsert("employee_departments", links);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("employee_departments", null, {});
    await queryInterface.bulkDelete("employees", null, {});
    await queryInterface.bulkDelete("departments", null, {});
  },
};