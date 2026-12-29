/**
 * Definitions and helpers for academics.schema.
 */

import { z } from "zod";

/**
 * Helper that handles required text.
 */
const requiredText = (label, max, min = 1) =>
  z
    .string()
    .trim()
    .min(1, `${label} is required`)
    .min(min, `${label} must be at least ${min} characters`)
    .max(max, `${label} must be ${max} characters or fewer`);

/**
 * Helper that handles optional text.
 */
const optionalText = (label, max) =>
  z.string().trim().max(max, `${label} must be ${max} characters or fewer`);

/**
 * Helper that handles optional count.
 */
const optionalCount = (label, max) =>
  z.coerce
    .string()
    .trim()
    .refine(
      (value) => value === "" || (/^\d+$/.test(value) && Number(value) <= max),
      `${label} must be a whole number from 0 to ${max}`
    );

const status = z.enum(["active", "inactive"]);

export const classSchema = z.object({
  name: requiredText("Class name", 50),
  academic_year: z
    .string()
    .trim()
    .min(1, "Academic year is required")
    .refine((value) => {
      const match = /^(\d{4})-(\d{4})$/.exec(value);
      return Boolean(match) && Number(match[2]) === Number(match[1]) + 1;
    }, "Use the format 2026-2027"),
  sections: optionalCount("Number of sections", 50),
  description: optionalText("Description", 500),
  status,
});

export const sectionSchema = z.object({
  class_obj: z.coerce.string().min(1, "Please select a class"),
  name: requiredText("Section name", 20),
  capacity: optionalCount("Capacity", 200),
});

export const subjectSchema = z.object({
  name: requiredText("Subject name", 100, 2),
  code: z
    .string()
    .trim()
    .toUpperCase()
    .min(1, "Subject code is required")
    .regex(/^[A-Z0-9-]{2,20}$/, "Use 2 to 20 letters, numbers or hyphens"),
  description: optionalText("Description", 500),
  status,
});

export const roomSchema = z.object({
  name: requiredText("Room name", 50),
  location: optionalText("Location", 100),
  capacity: optionalCount("Capacity", 1000),
});
