/**
 * Definitions and helpers for operations.schema.
 */

import { z } from "zod";

/**
 * Helper that handles choose.
 */
const choose = (message) => z.coerce.string().min(1, message);

/**
 * Helper that handles text.
 */
const text = (label, max = 100) =>
  z.coerce
    .string()
    .trim()
    .min(1, `${label} is required`)
    .max(max, `${label} must be ${max} characters or fewer`);

/**
 * Helper that handles note.
 */
const note = (label) => z.coerce.string().max(500, `${label} must be 500 characters or fewer`).optional();

/**
 * Helper that handles is blank.
 */
const isBlank = (value) => value === undefined || value === null || value === "";

/**
 * Helper that handles positive.
 */
const positive = (label) =>
  z.coerce.string().refine((value) => Number(value) > 0, `${label} must be more than 0`);

/**
 * Helper that handles positive whole.
 */
const positiveWhole = (label) =>
  z.coerce
    .string()
    .refine((value) => /^\d+$/.test(value) && Number(value) > 0, `${label} must be a whole number above 0`);

/**
 * Helper that handles optional amount.
 */
const optionalAmount = (label) =>
  z
    .any()
    .refine((value) => isBlank(value) || Number(value) >= 0, `${label} cannot be negative`);

export const departmentSchema = z.object({
  name: text("Department name"),
  description: note("Description"),
});

export const employeeSchema = z.object({
  user: choose("Please select a user"),
  designation: text("Designation"),
  department: choose("Please select a department"),
  salary: positive("Salary"),
  join_date: z.string({ error: "Join date is required" }).min(1, "Join date is required"),
  leave_balance: optionalAmount("Leave balance"),
});

export const leaveRequestSchema = z
  .object({
    employee: choose("Please select an employee"),
    start_date: text("Start date"),
    end_date: text("End date"),
    reason: note("Reason"),
  })
  .refine((values) => values.end_date >= values.start_date, {
    message: "End date cannot be before the start date",
    path: ["end_date"],
  });

export const payrollSchema = z.object({
  employee: choose("Please select an employee"),
  month: text("Month"),
  basic_salary: positive("Basic salary"),
  allowances: optionalAmount("Allowances"),
  deductions: optionalAmount("Deductions"),
});

export const busSchema = z.object({
  bus_no: text("Bus number", 30),
  capacity: positiveWhole("Capacity"),
});

export const busRouteSchema = z.object({
  name: text("Route name"),
  description: note("Description"),
});

export const busStopSchema = z.object({
  route: choose("Please select a route"),
  name: text("Stop name"),
  stop_order: positiveWhole("Stop order"),
});

export const busStudentSchema = z.object({
  bus: choose("Please select a bus"),
  student: choose("Please select a student"),
});

export const busAttendanceSchema = z.object({
  bus_student: choose("Please select a student"),
  date: text("Date"),
});

export const feeSchema = z.object({
  student: choose("Please select a student"),
  amount: positive("Amount"),
  due_date: text("Due date"),
});

/**
 * Loads payment schema.
 */
export const getPaymentSchema = (balance) =>
  z.object({
    amount_paid: positive("Amount").refine(
      (value) => !(Number(balance) > 0) || Number(value) <= Number(balance),
      "Amount cannot be more than the balance"
    ),
    payment_date: text("Payment date"),
  });
