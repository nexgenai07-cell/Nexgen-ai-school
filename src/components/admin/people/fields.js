/**
 * Field definitions for the account part of the forms.
 */
const STATUS_OPTIONS = [
  { value: "active", label: "Active" },
  { value: "inactive", label: "Inactive" },
];

export const nameField = { name: "name", label: "Full name", required: true };
export const emailField = { name: "email", label: "Email", type: "email", required: true };
export const passwordField = { name: "password", label: "Password", type: "password", required: true, minLength: 8 };
export const statusField = { name: "status", label: "Status", type: "select", required: true, options: STATUS_OPTIONS };
