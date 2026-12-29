/**
 * API requests for the documents feature.
 */

import api from "@/lib/axiosInstance";

/**
 * Loads documents.
 * Endpoint: GET /documents/documents/
 */
export const fetchDocuments = (...args) =>
  api.get("/documents/documents/", ...args);

/**
 * Loads document types.
 * Endpoint: GET /documents/document-types/
 */
export const fetchDocumentTypes = (...args) =>
  api.get("/documents/document-types/", ...args);

/**
 * Updates document types by id.
 * Endpoint: PATCH /documents/document-types/{id}/
 */
export const updateDocumentTypesById = (id, ...args) =>
  api.patch(`/documents/document-types/${id}/`, ...args);

/**
 * Creates document types.
 * Endpoint: POST /documents/document-types/
 */
export const createDocumentTypes = (...args) =>
  api.post("/documents/document-types/", ...args);

/**
 * Creates documents.
 * Endpoint: POST /documents/documents/
 */
export const createDocuments = (...args) =>
  api.post("/documents/documents/", ...args);

/**
 * Removes documents by id.
 * Endpoint: DELETE /documents/documents/{id}/
 */
export const removeDocumentsById = (id, ...args) =>
  api.delete(`/documents/documents/${id}/`, ...args);

/**
 * Removes document types by id.
 * Endpoint: DELETE /documents/document-types/{id}/
 */
export const removeDocumentTypesById = (id, ...args) =>
  api.delete(`/documents/document-types/${id}/`, ...args);
