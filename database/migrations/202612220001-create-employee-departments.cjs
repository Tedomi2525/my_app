"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("departments", {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
      code: { type: Sequelize.STRING(20), allowNull: false, unique: true },
      name: { type: Sequelize.STRING(120), allowNull: false, unique: true },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn("NOW") },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn("NOW") },
    });

    await queryInterface.createTable("employees", {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
      employee_code: { type: Sequelize.STRING(20), allowNull: false, unique: true },
      surname: { type: Sequelize.STRING(120), allowNull: false },
      given_name: { type: Sequelize.STRING(80), allowNull: false },
      birth_date: { type: Sequelize.DATEONLY },
      gender: { type: Sequelize.STRING(10), allowNull: false },
      start_date: { type: Sequelize.DATEONLY, allowNull: false },
      education_level: { type: Sequelize.STRING(80) },
      phone: { type: Sequelize.STRING(30) },
      address: { type: Sequelize.TEXT },
      email: { type: Sequelize.STRING(255), allowNull: false, unique: true },
      role: { type: Sequelize.STRING(80), allowNull: false, defaultValue: "Nhân viên" },
      status: { type: Sequelize.STRING(30), allowNull: false, defaultValue: "Đang làm việc" },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn("NOW") },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn("NOW") },
    });

    await queryInterface.createTable("employee_departments", {
      employee_id: { type: Sequelize.INTEGER, primaryKey: true, allowNull: false, references: { model: "employees", key: "id" }, onDelete: "CASCADE", onUpdate: "CASCADE" },
      department_id: { type: Sequelize.INTEGER, primaryKey: true, allowNull: false, references: { model: "departments", key: "id" }, onDelete: "CASCADE", onUpdate: "CASCADE" },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn("NOW") },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn("NOW") },
    });
    await queryInterface.addIndex("employee_departments", ["department_id"]);
  },

  async down(queryInterface) {
    await queryInterface.dropTable("employee_departments");
    await queryInterface.dropTable("employees");
    await queryInterface.dropTable("departments");
  },
};
