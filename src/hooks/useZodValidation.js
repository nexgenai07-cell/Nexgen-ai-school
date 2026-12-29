/**
 * Form validation helpers built on Zod schemas.
 */

import { useState } from "react";

/** Validates the data and returns the first error message for each invalid field. */
export const getFieldErrors = (schema, data) => {
  const result = schema.safeParse(data);
  if (result.success) return {};

  return result.error.issues.reduce((errors, issue) => {
    const field = issue.path[0];
    if (!errors[field]) errors[field] = issue.message;
    return errors;
  }, {});
};

/**
 * Shows validation errors only after the user has tried to submit.
 *
 * @param {object} schema Zod schema for the form.
 * @param {object} data Current form values.
 * @param {boolean} isOpen Whether the form is currently open.
 * @returns {object} The visible errors and a validate function.
 */
export function useZodValidation(schema, data, isOpen) {
  const [attempted, setAttempted] = useState(false);
  const [wasOpen, setWasOpen] = useState(isOpen);

  // Reset the submit attempt whenever the form is opened or closed.
  if (isOpen !== wasOpen) {
    setWasOpen(isOpen);
    setAttempted(false);
  }

  const errors = attempted ? getFieldErrors(schema, data) : {};

  // Marks the form as submitted and reports whether the data is valid.
  const validate = () => {
    setAttempted(true);
    return schema.safeParse(data).success;
  };

  return { errors, validate };
}
