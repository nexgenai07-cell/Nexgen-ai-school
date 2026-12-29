/**
 * Definitions and helpers for finance.schema.
 */

import { z } from "zod";

const positiveAmount = z.coerce
  .string()
  .refine((value) => Number(value) > 0, "Amount must be more than 0");

const requiredDate = z.string({ error: "Date is required" }).min(1, "Date is required");

export const paymentCreateSchema = z.object({
  student: z.coerce.string({ error: "Please select a student" }).min(1, "Please select a student"),
  amount_paid: positiveAmount,
  payment_date: requiredDate,
});

export const paymentEditSchema = z.object({ amount_paid: positiveAmount });

export const expenseSchema = z.object({
  description: z
    .string({ error: "Description is required" })
    .trim()
    .min(3, "Description must be at least 3 characters")
    .max(300, "Description must be 300 characters or fewer"),
  amount: positiveAmount,
  date: requiredDate,
});

export const teacherProfileSchema = z.object({
  phone: z.coerce.string().trim().regex(/^$|^\+?[\d\s-]{10,15}$/, "Enter a valid phone number"),
  experience: z.coerce
    .string()
    .trim()
    .refine((value) => value === "" || (/^\d+$/.test(value) && Number(value) <= 60), "Experience must be 0 to 60 years"),
});
