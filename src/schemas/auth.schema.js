/**
 * Definitions and helpers for auth.schema.
 */

import { z } from "zod";

const email = z.string().trim().min(1, "Email is required").email("Enter a valid email address");

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Password is required"),
});

const baseFields = {
  full_name: z
    .string()
    .trim()
    .min(3, "Full name must be at least 3 characters")
    .max(80, "Full name is too long")
    .regex(/^[\p{L}\s.'-]+$/u, "Name can only contain letters"),
  email,
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Za-z]/, "Password needs at least one letter")
    .regex(/\d/, "Password needs at least one number"),
  confirm_password: z.string().min(1, "Please confirm your password"),
};

const roleFields = {
  student: { class_id: z.coerce.string().min(1, "Please select a class") },
  teacher: { cnic: z.string().regex(/^\d{5}-\d{7}-\d$/, "Use the format 12345-1234567-1") },
  parent: {
    child_roll_number: z.string().trim().min(1, "Child's roll number is required"),
    relation: z.string().min(1, "Please select a relation"),
  },
};

/**
 * Loads register schema.
 */
export const getRegisterSchema = (role) =>
  z
    .object({ ...baseFields, ...roleFields[role] })
    .refine((values) => values.password === values.confirm_password, {
      message: "Passwords do not match",
      path: ["confirm_password"],
    });
