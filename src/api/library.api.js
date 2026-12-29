/**
 * API requests for the library feature.
 */

import api from "@/lib/axiosInstance";

/**
 * Loads books.
 * Endpoint: GET /library/books/
 */
export const fetchBooks = (...args) =>
  api.get("/library/books/", ...args);

/**
 * Loads book issues.
 * Endpoint: GET /library/book-issues/
 */
export const fetchBookIssues = (...args) =>
  api.get("/library/book-issues/", ...args);

/**
 * Loads book issue history.
 * Endpoint: GET /library/book-issue-history/
 */
export const fetchBookIssueHistory = (...args) =>
  api.get("/library/book-issue-history/", ...args);

/**
 * Updates books by id.
 * Endpoint: PATCH /library/books/{id}/
 */
export const updateBooksById = (id, ...args) =>
  api.patch(`/library/books/${id}/`, ...args);

/**
 * Creates books.
 * Endpoint: POST /library/books/
 */
export const createBooks = (...args) =>
  api.post("/library/books/", ...args);

/**
 * Creates book issues.
 * Endpoint: POST /library/book-issues/
 */
export const createBookIssues = (...args) =>
  api.post("/library/book-issues/", ...args);

/**
 * Updates book issues by id.
 * Endpoint: PATCH /library/book-issues/{issueId}/
 */
export const updateBookIssuesById = (issueId, ...args) =>
  api.patch(`/library/book-issues/${issueId}/`, ...args);

/**
 * Removes books by id.
 * Endpoint: DELETE /library/books/{id}/
 */
export const removeBooksById = (id, ...args) =>
  api.delete(`/library/books/${id}/`, ...args);

/**
 * Removes book issues by id.
 * Endpoint: DELETE /library/book-issues/{id}/
 */
export const removeBookIssuesById = (id, ...args) =>
  api.delete(`/library/book-issues/${id}/`, ...args);
