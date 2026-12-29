import type { Employee } from "@/data/employees";
import type { EmployeeFormValues } from "@/lib/validators/employee";

const GRAPHQL_URL =
  typeof window === "undefined"
    ? "http://127.0.0.1:5000/graphql"
    : "/api/graphql";

async function gqlFetch<T>(
  query: string,
  variables?: Record<string, unknown>
): Promise<T> {
  const res = await fetch(GRAPHQL_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
    cache: "no-store", 
  });

  const json = await res.json();
  if (!res.ok || json.errors?.length) {
    throw new Error(json.errors?.[0]?.message || "Lỗi gọi GraphQL");
  }
  return json.data as T;
}

interface GqlEmployeeNode {
  rowId: number;
  maNhanVien: string;
  hoDem: string;
  ten: string;
  ngaySinh: string | null;
  gioiTinh: "Nam" | "Nữ";
  ngayBatDau: string;
  capHoc: string;
  soDienThoai: string;
  diaChi: string | null;
  email: string;
  vaiTro: string | null;
  trangThai: "Đang làm việc" | "Đã nghỉ việc";
  employeeDepartmentsByEmployeeId: {
    nodes: Array<{
      rowId: number;
      departmentByDepartmentId: { rowId: number; name: string } | null;
    }>;
  };
}

const EMPLOYEE_FIELDS = `
  rowId
  maNhanVien
  hoDem
  ten
  ngaySinh
  gioiTinh
  ngayBatDau
  capHoc
  soDienThoai
  diaChi
  email
  vaiTro
  trangThai
  employeeDepartmentsByEmployeeId {
    nodes {
      rowId
      departmentByDepartmentId {
        rowId
        name
      }
    }
  }
`;

function mapToEmployee(node: GqlEmployeeNode): Employee {
  return {
    maNhanVien: node.maNhanVien,
    hoDem: node.hoDem,
    ten: node.ten,
    ngaySinh: node.ngaySinh ?? "",
    gioiTinh: node.gioiTinh,
    ngayBatDau: node.ngayBatDau,
    capHoc: node.capHoc,
    soDienThoai: node.soDienThoai,
    diaChi: node.diaChi ?? "",
    phongBan: node.employeeDepartmentsByEmployeeId.nodes
      .map((n) => n.departmentByDepartmentId?.name)
      .filter((name): name is string => Boolean(name)),
    email: node.email,
    vaiTro: node.vaiTro ?? "",
    trangThai: node.trangThai,
  };
}

export async function fetchAllEmployees(): Promise<Employee[]> {
  const data = await gqlFetch<{
    allEmployees: { nodes: GqlEmployeeNode[] };
  }>(`
    query AllEmployees {
      allEmployees {
        nodes { ${EMPLOYEE_FIELDS} }
      }
    }
  `);
  return data.allEmployees.nodes.map(mapToEmployee);
}

export async function fetchEmployeeByCode(
  maNhanVien: string
): Promise<Employee | null> {
  const data = await gqlFetch<{
    employeeByMaNhanVien: GqlEmployeeNode | null;
  }>(
    `
    query EmployeeByCode($maNhanVien: String!) {
      employeeByMaNhanVien(maNhanVien: $maNhanVien) {
        ${EMPLOYEE_FIELDS}
      }
    }
  `,
    { maNhanVien }
  );
  return data.employeeByMaNhanVien
    ? mapToEmployee(data.employeeByMaNhanVien)
    : null;
}

async function fetchDepartmentMap(): Promise<Record<string, number>> {
  const data = await gqlFetch<{
    allDepartments: { nodes: Array<{ rowId: number; name: string }> };
  }>(`
    query AllDepartments {
      allDepartments {
        nodes { rowId name }
      }
    }
  `);
  return Object.fromEntries(
    data.allDepartments.nodes.map((d) => [d.name, d.rowId])
  );
}

export async function createEmployeeApi(values: EmployeeFormValues) {
  const deptMap = await fetchDepartmentMap();

  const created = await gqlFetch<{
    createEmployee: { employee: { rowId: number } };
  }>(
    `
    mutation CreateEmployee($employee: EmployeeInput!) {
      createEmployee(input: { employee: $employee }) {
        employee { rowId }
      }
    }
  `,
    {
      employee: {
        maNhanVien: values.maNhanVien.trim(),
        hoDem: values.hoDem.trim(),
        ten: values.ten.trim(),
        ngaySinh: values.ngaySinh || null, 
        gioiTinh: values.gioiTinh,
        ngayBatDau: values.ngayBatDau,
        capHoc: values.capHoc,
        soDienThoai: values.soDienThoai.trim(),
        diaChi: values.diaChi.trim() || null,
        email: values.email.trim(),
        vaiTro: values.vaiTro || null,
        trangThai: values.trangThai,
      },
    }
  );

  const employeeId = created.createEmployee.employee.rowId;

  for (const deptName of values.phongBan) {
    const departmentId = deptMap[deptName];
    if (departmentId) {
      await gqlFetch(
        `
        mutation LinkDepartment($employeeId: Int!, $departmentId: Int!) {
          createEmployeeDepartment(
            input: { employeeDepartment: { employeeId: $employeeId, departmentId: $departmentId } }
          ) {
            employeeDepartment { rowId }
          }
        }
      `,
        { employeeId, departmentId }
      );
    }
  }
}

export async function updateEmployeeApi(
  maNhanVien: string,
  values: EmployeeFormValues
) {
  const [deptMap, currentData] = await Promise.all([
    fetchDepartmentMap(),
    gqlFetch<{ employeeByMaNhanVien: GqlEmployeeNode | null }>(
      `query GetCurrent($maNhanVien: String!) {
        employeeByMaNhanVien(maNhanVien: $maNhanVien) { ${EMPLOYEE_FIELDS} }
      }`,
      { maNhanVien }
    ),
  ]);

  const current = currentData.employeeByMaNhanVien;
  if (!current) throw new Error("Không tìm thấy nhân viên");

  await gqlFetch(
    `
    mutation UpdateEmployee($maNhanVien: String!, $patch: EmployeePatch!) {
      updateEmployeeByMaNhanVien(
        input: { maNhanVien: $maNhanVien, employeePatch: $patch }
      ) {
        employee { rowId }
      }
    }
  `,
    {
      maNhanVien,
      patch: {
        hoDem: values.hoDem.trim(),
        ten: values.ten.trim(),
        ngaySinh: values.ngaySinh || null,
        gioiTinh: values.gioiTinh,
        ngayBatDau: values.ngayBatDau,
        capHoc: values.capHoc,
        soDienThoai: values.soDienThoai.trim(),
        diaChi: values.diaChi.trim() || null,
        email: values.email.trim(),
        vaiTro: values.vaiTro || null,
        trangThai: values.trangThai,
      },
    }
  );

  for (const link of current.employeeDepartmentsByEmployeeId.nodes) {
    await gqlFetch(
      `mutation UnlinkDept($rowId: Int!) {
        deleteEmployeeDepartmentByRowId(input: { rowId: $rowId }) {
          deletedEmployeeDepartmentId
        }
      }`,
      { rowId: link.rowId }
    );
  }

  for (const deptName of values.phongBan) {
    const departmentId = deptMap[deptName];
    if (departmentId) {
      await gqlFetch(
        `mutation LinkDept($employeeId: Int!, $departmentId: Int!) {
          createEmployeeDepartment(
            input: { employeeDepartment: { employeeId: $employeeId, departmentId: $departmentId } }
          ) {
            employeeDepartment { rowId }
          }
        }`,
        { employeeId: current.rowId, departmentId }
      );
    }
  }
}

export async function deleteEmployeeApi(maNhanVien: string) {
  await gqlFetch(
    `
    mutation DeleteEmployee($maNhanVien: String!) {
      deleteEmployeeByMaNhanVien(input: { maNhanVien: $maNhanVien }) {
        deletedEmployeeId
      }
    }
  `,
    { maNhanVien }
  );
}