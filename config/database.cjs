const url = process.env.DATABASE_URL || "postgres://employee_app:employee_dev_password@localhost:5432/employee_db";

module.exports = {
  development: { url, dialect: "postgres", logging: false },
};
