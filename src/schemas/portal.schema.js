/**
 * Definitions and helpers for portal.schema.
 */

import { z } from "zod";

/**
 * Helper that handles text.
 */
const text = (label, max, min = 1) =>
  z
    .string()
    .trim()
    .min(1, `${label} is required`)
    .min(min, `${label} must be at least ${min} characters`)
    .max(max, `${label} must be ${max} characters or fewer`);

/**
 * Helper that handles choose.
 */
const choose = (message) => z.coerce.string().min(1, message);

export const studentComplaintSchema = z.object({
  subject: text("Subject", 150, 3),
  complaint_type: choose("Please select a complaint type"),
  message: text("Description", 1000, 10),
});

export const parentComplaintSchema = z.object({
  title: text("Title", 150, 3),
  complaint_type: choose("Please select a complaint type"),
  student_id: choose("Please select a child"),
  description: text("Description", 1000, 10),
});

export const parentMessageSchema = z.object({
  receiver: choose("Please select a receiver"),
  subject: text("Subject", 150),
  message: text("Message", 2000),
});

export const profileSchema = z.object({
  full_name: text("Full name", 80, 3),
  email: z.string().trim().min(1, "Email is required").email("Enter a valid email address"),
  phone: z
    .string()
    .trim()
    .regex(/^$|^\+?[\d\s-]{10,15}$/, "Enter a valid phone number")
    .optional(),
});

export const MAX_UPLOAD_SIZE = 10 * 1024 * 1024;

/**
 * Loads file error.
 */
export const getFileError = (file) =>
  file && file.size > MAX_UPLOAD_SIZE ? "File must be 10 MB or smaller" : "";
