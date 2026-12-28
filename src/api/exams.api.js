/**
 * API requests for the exams feature.
 */

import api from "@/lib/axiosInstance";

/**
 * Loads exams.
 * Endpoint: GET /exams/exams/
 */
export const fetchExams = (...args) =>
  api.get("/exams/exams/", ...args);

/**
 * Loads grade scale.
 * Endpoint: GET /exams/grade-scale/
 */
export const fetchGradeScale = (...args) =>
  api.get("/exams/grade-scale/", ...args);

/**
 * Loads questions.
 * Endpoint: GET /exams/questions/
 */
export const fetchQuestions = (...args) =>
  api.get("/exams/questions/", ...args);

/**
 * Loads student answers.
 * Endpoint: GET /exams/student-answers/
 */
export const fetchStudentAnswers = (...args) =>
  api.get("/exams/student-answers/", ...args);

/**
 * Loads ai auto checking.
 * Endpoint: GET /exams/ai-auto-checking/
 */
export const fetchAiAutoChecking = (...args) =>
  api.get("/exams/ai-auto-checking/", ...args);

/**
 * Loads results.
 * Endpoint: GET /exams/results/
 */
export const fetchResults = (...args) =>
  api.get("/exams/results/", ...args);
