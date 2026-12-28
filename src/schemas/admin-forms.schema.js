/**
 * Definitions and helpers for admin-forms.schema.
 */

import { z } from "zod";

/**
 * Helper that handles choose.
 */
const choose = (message) => z.coerce.string({ error: message }).min(1, message);

/**
 * Helper that handles text.
 */
const text = (label, max = 150) =>
  z.coerce
    .string({ error: `${label} is required` })
    .trim()
    .min(1, `${label} is required`)
    .max(max, `${label} must be ${max} characters or fewer`);

/**
 * Helper that handles note.
 */
const note = (label) => z.coerce.string().max(1000, `${label} must be 1000 characters or fewer`).optional();

/**
 * Helper that handles whole.
 */
const whole = (label) =>
  z.coerce
    .string()
    .refine((value) => /^\d+$/.test(value) && Number(value) > 0, `${label} must be a whole number above 0`);

/**
 * Helper that handles positive.
 */
const positive = (label) =>
  z.coerce.string().refine((value) => Number(value) > 0, `${label} must be more than 0`);

/**
 * Ends after start.
 */
const endAfterStart = (start, end) => [
  (values) => !values[start] || !values[end] || values[end] > values[start],
  { message: "End time must be after the start time", path: [end] },
];

export const bookSchema = z
  .object({
    title: text("Title"),
    author: text("Author"),
    total_copies: whole("Total copies"),
    available_copies: z.any(),
  })
  .refine(
    ({ available_copies: available, total_copies: total }) =>
      available === undefined || available === "" || (Number(available) >= 0 && Number(available) <= Number(total)),
    { message: "Available copies cannot be more than total copies", path: ["available_copies"] }
  );

export const bookIssueSchema = z.object({
  student: choose("Please select a student"),
  due_date: text("Due date"),
});

export const documentTypeSchema = z.object({
  name: text("Type name", 80),
  description: note("Description"),
});

export const documentUploadSchema = z.object({
  user: choose("Please select a user"),
  doc_type: choose("Please select a document type"),
  file: z
    .any()
    .refine(Boolean, "Please choose a file")
    .refine((file) => !file || file.size <= 10 * 1024 * 1024, "File must be 10 MB or smaller"),
});

export const visitorSchema = z.object({
  name: text("Visitor name", 80),
  phone: z.coerce.string().trim().regex(/^\+?[\d\s-]{10,15}$/, "Enter a valid phone number"),
  purpose: text("Purpose", 200),
});

export const canteenCategorySchema = z.object({
  name: text("Category name", 80),
  description: note("Description"),
});

export const menuItemSchema = z.object({
  name: text("Item name", 80),
  category: choose("Please select a category"),
  price: positive("Price"),
  stock: z.any().refine((value) => !value || /^\d+$/.test(String(value)), "Stock must be a whole number"),
});

export const orderSchema = z.object({
  menu_item: choose("Please select a menu item"),
  student: choose("Please select a student"),
  quantity: whole("Quantity"),
});

export const ptmSchema = z.object({
  class_obj: choose("Please select a class"),
  name: text("PTM name"),
  date: text("Date"),
  description: note("Description"),
});

export const ptmMeetingSchema = z
  .object({
    ptm: choose("Please select a PTM"),
    student: choose("Please select a student"),
    teacher: choose("Please select a teacher"),
    meeting_date: text("Meeting date"),
    start_time: text("Start time"),
    end_time: text("End time"),
    notes: note("Notes"),
  })
  .refine(...endAfterStart("start_time", "end_time"));

export const attendeeSchema = z.object({
  ptm_meeting: choose("Please select a meeting"),
  parent: choose("Please select a parent"),
});

export const eventSchema = z.object({
  name: text("Event name"),
  event_date: text("Event date"),
  location: text("Location"),
  max_participants: z
    .any()
    .refine((value) => !value || /^[1-9]\d*$/.test(String(value)), "Enter a whole number above 0"),
  description: note("Description"),
});

export const participantSchema = z.object({
  student_id: choose("Please select a student"),
});

export const inventorySchema = z.object({
  item_name: text("Item name"),
  category: text("Category", 80),
  total_quantity: whole("Total quantity"),
});

export const attendanceRecordSchema = z
  .object({
    student_id: choose("Please select a student"),
    class_id: choose("Please select a class"),
    date: text("Date"),
    time_in: z.string().optional(),
    time_out: z.string().optional(),
    remarks: note("Remarks"),
  })
  .refine(...endAfterStart("time_in", "time_out"));
