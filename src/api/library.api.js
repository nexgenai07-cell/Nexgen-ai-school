import api from "@/lib/axiosInstance";

export const fetchBooks = (...args) =>
  api.get("/library/books/", ...args);

export const fetchBookIssues = (...args) =>
  api.get("/library/book-issues/", ...args);

export const fetchBookIssueHistory = (...args) =>
  api.get("/library/book-issue-history/", ...args);

export const updateBooksById = (id, ...args) =>
  api.patch(`/library/books/${id}/`, ...args);

export const createBooks = (...args) =>
  api.post("/library/books/", ...args);

export const createBookIssues = (...args) =>
  api.post("/library/book-issues/", ...args);

export const updateBookIssuesById = (issueId, ...args) =>
  api.patch(`/library/book-issues/${issueId}/`, ...args);

export const removeBooksById = (id, ...args) =>
  api.delete(`/library/books/${id}/`, ...args);

export const removeBookIssuesById = (id, ...args) =>
  api.delete(`/library/book-issues/${id}/`, ...args);
