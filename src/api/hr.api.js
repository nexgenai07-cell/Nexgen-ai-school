import api from "@/lib/axiosInstance";

export const fetchDepartments = (...args) =>
  api.get("/hr/departments/", ...args);

export const fetchEmployees = (...args) =>
  api.get("/hr/employees/", ...args);

export const fetchLeaves = (...args) =>
  api.get("/hr/leaves/", ...args);

export const fetchPayroll = (...args) =>
  api.get("/hr/payroll/", ...args);

export const updateDepartmentsById = (id, ...args) =>
  api.patch(`/hr/departments/${id}/`, ...args);

export const createDepartments = (...args) =>
  api.post("/hr/departments/", ...args);

export const updateEmployeesById = (id, ...args) =>
  api.patch(`/hr/employees/${id}/`, ...args);

export const createEmployees = (...args) =>
  api.post("/hr/employees/", ...args);

export const updateLeavesById = (id, ...args) =>
  api.patch(`/hr/leaves/${id}/`, ...args);

export const createLeaves = (...args) =>
  api.post("/hr/leaves/", ...args);

export const updatePayrollById = (id, ...args) =>
  api.patch(`/hr/payroll/${id}/`, ...args);

export const createPayroll = (...args) =>
  api.post("/hr/payroll/", ...args);

export const removeDepartmentsById = (id, ...args) =>
  api.delete(`/hr/departments/${id}/`, ...args);

export const removeEmployeesById = (id, ...args) =>
  api.delete(`/hr/employees/${id}/`, ...args);

export const removeLeavesById = (id, ...args) =>
  api.delete(`/hr/leaves/${id}/`, ...args);

export const removePayrollById = (id, ...args) =>
  api.delete(`/hr/payroll/${id}/`, ...args);
