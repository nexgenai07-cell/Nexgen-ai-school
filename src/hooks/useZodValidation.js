import { useState } from "react";

export const getFieldErrors = (schema, data) => {
  const result = schema.safeParse(data);
  if (result.success) return {};

  return result.error.issues.reduce((errors, issue) => {
    const field = issue.path[0];
    if (!errors[field]) errors[field] = issue.message;
    return errors;
  }, {});
};

export function useZodValidation(schema, data, isOpen) {
  const [attempted, setAttempted] = useState(false);
  const [wasOpen, setWasOpen] = useState(isOpen);

  if (isOpen !== wasOpen) {
    setWasOpen(isOpen);
    setAttempted(false);
  }

  const errors = attempted ? getFieldErrors(schema, data) : {};

  const validate = () => {
    setAttempted(true);
    return schema.safeParse(data).success;
  };

  return { errors, validate };
}
