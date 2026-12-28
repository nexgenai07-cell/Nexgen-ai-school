/**
 * Definitions and helpers for teacher.schema.
 */

import { z } from "zod";

/**
 * Helper that handles choose.
 */
const choose = (message) => z.coerce.string().min(1, message);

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
 * Helper that handles note.
 */
const note = (label) => z.string().max(1000, `${label} must be 1000 characters or fewer`).optional();

/**
 * Helper that handles date.
 */
const date = (label) => z.string().min(1, `${label} is required`);

const marks = z.coerce
  .number({ error: "Enter total marks as a number" })
  .int("Total marks must be a whole number")
  .min(1, "Total marks must be at least 1")
  .max(1000, "Total marks cannot be more than 1000");

export const teacherAssignmentSchema = z.object({
  title: text("Title", 150, 3),
  description: note("Description"),
  class_obj: choose("Please select a class"),
  subject: choose("Please select a subject"),
  due_date: date("Due date"),
  total_marks: marks,
});

export const messageSchema = z.object({
  receiver: choose("Please select a recipient"),
  subject: text("Subject", 150),
  message: text("Message", 2000),
});

export const leaveSchema = z
  .object({
    leave_type: choose("Please select a leave type"),
    start_date: date("Start date"),
    end_date: date("End date"),
    reason: text("Reason", 500, 5),
    notes: note("Notes"),
  })
  .refine((values) => !values.start_date || !values.end_date || values.end_date >= values.start_date, {
    message: "End date cannot be before the start date",
    path: ["end_date"],
  });

export const examSchema = z.object({
  name: text("Exam name", 150, 3),
  class_obj: choose("Please select a class"),
  subject: choose("Please select a subject"),
  date: date("Exam date"),
  total_marks: marks,
  description: note("Description"),
});

export const behaviorLogSchema = z.object({
  student: choose("Please select a student"),
  date: date("Date"),
  description: text("Description", 1000, 5),
  action_taken: note("Action taken"),
});

export const meetingSchema = z.object({
  notes: note("Notes"),
  parentFeedback: note("Parent feedback"),
  actionPlan: note("Action plan"),
});
