/**
 * Definitions and helpers for admin.schema.
 */

import { z } from "zod";

/**
 * Helper that handles required.
 */
const required = (label, max = 100) =>
  z.string().trim().min(1, `${label} is required`).max(max, `${label} must be ${max} characters or fewer`);

const userFields = {
  name: required("Full name", 80).min(3, "Full name must be at least 3 characters"),
  email: z.string().trim().min(1, "Email is required").email("Enter a valid email address"),
  role: z.enum(["student", "teacher", "parent", "staff", "admin"]),
  status: z.enum(["pending", "active", "inactive", "rejected"]),
  phone: z
    .string()
    .trim()
    .regex(/^$|^\+?[\d\s-]{10,15}$/, "Enter a valid phone number"),
  address: z.string().trim().max(200, "Address must be 200 characters or fewer"),
};

export const userEditSchema = z.object(userFields);

export const userCreateSchema = z.object({
  ...userFields,
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Za-z]/, "Password needs at least one letter")
    .regex(/\d/, "Password needs at least one number"),
});

export const classSubjectSchema = z.object({
  class_obj: z.coerce.string().min(1, "Please select a class"),
  subject: z.coerce.string().min(1, "Please select a subject"),
  teacher: z.coerce.string(),
});

const assignmentFields = {
  title: required("Title", 150).min(3, "Title must be at least 3 characters"),
  subject: z.coerce.string().trim().min(1, "Subject is required"),
  class: z.coerce.string().trim().min(1, "Class is required"),
  due_date: z.string().min(1, "Due date is required"),
  status: z.enum(["active", "pending", "completed", "overdue"]),
  description: z.string().trim().max(1000, "Description must be 1000 characters or fewer"),
};

export const assignmentEditSchema = z.object(assignmentFields);

export const assignmentCreateSchema = z.object({
  ...assignmentFields,
  due_date: assignmentFields.due_date.refine(
    (value) => value >= new Date().toLocaleDateString("en-CA"),
    "Due date cannot be in the past"
  ),
});
