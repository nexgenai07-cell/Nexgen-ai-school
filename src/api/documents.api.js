import api from "@/lib/axiosInstance";

export const fetchDocuments = (...args) =>
  api.get("/documents/documents/", ...args);

export const fetchDocumentTypes = (...args) =>
  api.get("/documents/document-types/", ...args);

export const updateDocumentTypesById = (id, ...args) =>
  api.patch(`/documents/document-types/${id}/`, ...args);

export const createDocumentTypes = (...args) =>
  api.post("/documents/document-types/", ...args);

export const createDocuments = (...args) =>
  api.post("/documents/documents/", ...args);

export const removeDocumentsById = (id, ...args) =>
  api.delete(`/documents/documents/${id}/`, ...args);

export const removeDocumentTypesById = (id, ...args) =>
  api.delete(`/documents/document-types/${id}/`, ...args);
