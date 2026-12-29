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

export const registerSchema =
  z
    .object(baseFields)
    .refine((values) => values.password === values.confirm_password, {
      message: "Passwords do not match",
      path: ["confirm_password"],
    });
