/**
 * Converts a failed request into a message that can be shown to the user.
 */
export const getApiErrorMessage = (error, fallback = "Something went wrong. Please try again.") => {
  const response = error?.response;
  if (!response) {
    return error?.request
      ? "Network error. Please check your connection."
      : error?.message || fallback;
  }

  if (response.status === 429) return "Too many requests. Please try again later.";
  if (response.status >= 500) return "The server could not complete the request. Please try again later.";

  const data = response.data || {};
  if (data.detail) return data.detail;
  if (data.error) return data.error;

  const errors = data.errors;
  if (errors?.detail) return errors.detail;
  if (errors && typeof errors === "object") {
    const messages = Object.entries(errors).map(
      ([field, value]) => `${field}: ${[].concat(value).join(" ")}`
    );
    if (messages.length) return messages.join(" ");
  }

  return fallback;
};

/**
 * Gives every failed response the same readable fields, whatever shape the
 * backend used, so each screen can show the real reason for a failure.
 * The untouched body stays available as `response.originalData`.
 */
export const normalizeApiError = (error) => {
  const response = error?.response;
  if (!response || response.originalData !== undefined) {
    if (!response && error?.request) error.message = getApiErrorMessage(error);
    return error;
  }

  const message = getApiErrorMessage(error);
  const data = response.data;
  response.originalData = data;

  if (!(data instanceof Blob)) {
    const fields = data && typeof data === "object" ? data : {};
    response.data = { ...fields, detail: message, message, error: message };
  }
  error.message = message;
  return error;
};
