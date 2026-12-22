"use strict";

module.exports = {
  async up(queryInterface) {
    const now = new Date();
    const departments = [
      ["AUTO", "Phòng xe tự hành"], ["SERVICE", "Phòng dịch vụ"],
      ["SALES", "Phòng kinh doanh"], ["RND", "Phòng nghiên cứu giải pháp"],
    ];
    await queryInterface.bulkInsert("departments", departments.map(([code, name]) => ({ code, name, created_at: now, updated_at: now })));

    const people = [
      ["NV001", "Nguyễn Văn", "An", "1995-03-12", "Nam", "2023-06-01", "THPT", "0901234501", "Cầu Giấy, Hà Nội", "an.nv@company.vn", "Nhân viên", "AUTO"],
      ["NV002", "Trần Thị", "Bình", "1997-08-20", "Nữ", "2024-01-15", "Tiểu học", "0912345602", "Đống Đa, Hà Nội", "binh.tt@company.vn", "Nhân viên", "SERVICE"],
      ["NV003", "Lê Hoàng", "Cường", "1992-11-04", "Nam", "2022-09-10", "THCS", "0987654303", "Thanh Xuân, Hà Nội", "cuong.lh@company.vn", "Quản lý", "SALES"],
      ["NV004", "Phạm Minh", "Dung", "1996-05-19", "Nữ", "2023-03-01", "Mầm non", "0934567804", "Hai Bà Trưng, Hà Nội", "dung.pm@company.vn", "Nhân viên", "RND"],
      ["NV005", "Hoàng Đức", "Em", "1998-01-25", "Nam", "2024-07-01", "THPT", "0978123405", "Nam Từ Liêm, Hà Nội", "em.hd@company.vn", "Nhân viên", "AUTO"],
    ];
    await queryInterface.bulkInsert("employees", people.map(([employee_code, surname, given_name, birth_date, gender, start_date, education_level, phone, address, email, role]) => ({ employee_code, surname, given_name, birth_date, gender, start_date, education_level, phone, address, email, role, status: "Đang làm việc", created_at: now, updated_at: now })));

    const [employeeRows] = await queryInterface.sequelize.query("SELECT id, employee_code FROM employees");
    const [departmentRows] = await queryInterface.sequelize.query("SELECT id, code FROM departments");
    const employeeIds = new Map(employeeRows.map(({ employee_code, id }) => [employee_code, id]));
    const departmentIds = new Map(departmentRows.map(({ code, id }) => [code, id]));
    await queryInterface.bulkInsert("employee_departments", people.map(([employee_code, , , , , , , , , , , department]) => ({ employee_id: employeeIds.get(employee_code), department_id: departmentIds.get(department), created_at: now, updated_at: now })));
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("employee_departments", null, {});
    await queryInterface.bulkDelete("employees", null, {});
    await queryInterface.bulkDelete("departments", null, {});
  },
};
