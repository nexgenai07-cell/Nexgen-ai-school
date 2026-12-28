import api from "@/lib/axiosInstance";

export const fetchExams = (...args) =>
  api.get("/exams/exams/", ...args);

export const fetchGradeScale = (...args) =>
  api.get("/exams/grade-scale/", ...args);

export const fetchQuestions = (...args) =>
  api.get("/exams/questions/", ...args);

export const fetchStudentAnswers = (...args) =>
  api.get("/exams/student-answers/", ...args);

export const fetchAiAutoChecking = (...args) =>
  api.get("/exams/ai-auto-checking/", ...args);

export const fetchResults = (...args) =>
  api.get("/exams/results/", ...args);
