/**
 * Definitions and helpers for user.schema.
 */

import { z } from "zod";

const userFields = {
  name: z.string().trim().min(1, "Full name is required").min(3, "Full name must be at least 3 characters").max(80, "Full name is too long"),
  email: z.string().trim().min(1, "Email is required").email("Enter a valid email address"),
  phone: z.string().trim().regex(/^$|^\+?[\d\s-]{10,15}$/, "Enter a valid phone number").optional(),
};

const newPassword = z
  .string()
  .min(1, "New password is required")
  .min(8, "Password must be at least 8 characters")
  .regex(/[A-Za-z]/, "Password needs at least one letter")
  .regex(/\d/, "Password needs at least one number");

export const userModalEditSchema = z.object(userFields);

export const userModalCreateSchema = z.object({ ...userFields, password: newPassword });

export const passwordChangeSchema = z
  .object({
    current_password: z.string().min(1, "Current password is required"),
    new_password: newPassword,
    confirm_password: z.string().min(1, "Please confirm your new password"),
  })
  .refine((values) => values.new_password === values.confirm_password, {
    message: "Passwords do not match",
    path: ["confirm_password"],
  });
