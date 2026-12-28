/**
 * API requests for the hr feature.
 */

import api from "@/lib/axiosInstance";

/**
 * Loads departments.
 * Endpoint: GET /hr/departments/
 */
export const fetchDepartments = (...args) =>
  api.get("/hr/departments/", ...args);

/**
 * Loads employees.
 * Endpoint: GET /hr/employees/
 */
export const fetchEmployees = (...args) =>
  api.get("/hr/employees/", ...args);

/**
 * Loads leaves.
 * Endpoint: GET /hr/leaves/
 */
export const fetchLeaves = (...args) =>
  api.get("/hr/leaves/", ...args);

/**
 * Loads payroll.
 * Endpoint: GET /hr/payroll/
 */
export const fetchPayroll = (...args) =>
  api.get("/hr/payroll/", ...args);

/**
 * Updates departments by id.
 * Endpoint: PATCH /hr/departments/{id}/
 */
export const updateDepartmentsById = (id, ...args) =>
  api.patch(`/hr/departments/${id}/`, ...args);

/**
 * Creates departments.
 * Endpoint: POST /hr/departments/
 */
export const createDepartments = (...args) =>
  api.post("/hr/departments/", ...args);

/**
 * Updates employees by id.
 * Endpoint: PATCH /hr/employees/{id}/
 */
export const updateEmployeesById = (id, ...args) =>
  api.patch(`/hr/employees/${id}/`, ...args);

/**
 * Creates employees.
 * Endpoint: POST /hr/employees/
 */
export const createEmployees = (...args) =>
  api.post("/hr/employees/", ...args);

/**
 * Updates leaves by id.
 * Endpoint: PATCH /hr/leaves/{id}/
 */
export const updateLeavesById = (id, ...args) =>
  api.patch(`/hr/leaves/${id}/`, ...args);

/**
 * Creates leaves.
 * Endpoint: POST /hr/leaves/
 */
export const createLeaves = (...args) =>
  api.post("/hr/leaves/", ...args);

/**
 * Updates payroll by id.
 * Endpoint: PATCH /hr/payroll/{id}/
 */
export const updatePayrollById = (id, ...args) =>
  api.patch(`/hr/payroll/${id}/`, ...args);

/**
 * Creates payroll.
 * Endpoint: POST /hr/payroll/
 */
export const createPayroll = (...args) =>
  api.post("/hr/payroll/", ...args);

/**
 * Removes departments by id.
 * Endpoint: DELETE /hr/departments/{id}/
 */
export const removeDepartmentsById = (id, ...args) =>
  api.delete(`/hr/departments/${id}/`, ...args);

/**
 * Removes employees by id.
 * Endpoint: DELETE /hr/employees/{id}/
 */
export const removeEmployeesById = (id, ...args) =>
  api.delete(`/hr/employees/${id}/`, ...args);

/**
 * Removes leaves by id.
 * Endpoint: DELETE /hr/leaves/{id}/
 */
export const removeLeavesById = (id, ...args) =>
  api.delete(`/hr/leaves/${id}/`, ...args);

/**
 * Removes payroll by id.
 * Endpoint: DELETE /hr/payroll/{id}/
 */
export const removePayrollById = (id, ...args) =>
  api.delete(`/hr/payroll/${id}/`, ...args);
