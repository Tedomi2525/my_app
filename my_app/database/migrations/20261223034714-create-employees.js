"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("employees", {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      ma_nhan_vien: {
        type: Sequelize.STRING(50),
        allowNull: false,
        unique: true,
      },
      ho_dem: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      ten: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },
      ngay_sinh: {
        type: Sequelize.DATEONLY,
        allowNull: true,
      },
      gioi_tinh: {
        type: Sequelize.STRING(10),
        allowNull: false,
      },
      ngay_bat_dau: {
        type: Sequelize.DATEONLY,
        allowNull: false,
      },
      cap_hoc: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },
      so_dien_thoai: {
        type: Sequelize.STRING(20),
        allowNull: false,
      },
      dia_chi: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      email: {
        type: Sequelize.STRING(150),
        allowNull: false,
        unique: true,
      },
      vai_tro: {
        type: Sequelize.STRING(50),
        allowNull: true,
      },
      trang_thai: {
        type: Sequelize.STRING(50),
        allowNull: false,
        defaultValue: "Đang làm việc",
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn("NOW"),
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn("NOW"),
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("employees");
  },
};