/**
 * Screens for assignments, exams, attendance and behaviour, matching the fields
 * the backend accepts.
 */
const CLASSES = "/academics/classes/";
const SUBJECTS = "/academics/subjects/";
const TEACHERS = "/users/teachers/";
const STUDENTS = "/users/students/";
const EXAMS = "/exams/exams/";

const classField = { name: "class_obj", label: "Class", lookup: "classes", required: true };
const subjectField = { name: "subject", label: "Subject", lookup: "subjects", required: true };
const teacherField = { name: "teacher", label: "Teacher", lookup: "teachers" };
const studentField = { name: "student", label: "Student", lookup: "students", required: true };
const examField = { name: "exam", label: "Exam", lookup: "exams", required: true };

const SCHOOL_LOOKUPS = { classes: CLASSES, subjects: SUBJECTS, teachers: TEACHERS };

export const ASSIGNMENTS = {
  title: "Assignments",
  noun: "Assignment",
  url: "/assignments/assignments/",
  lookups: SCHOOL_LOOKUPS,
  nameLabel: "Title",
  statusKey: "status",
  fields: [
    { name: "title", label: "Title", required: true },
    classField,
    subjectField,
    teacherField,
    { name: "due_date", label: "Due date", type: "date", required: true },
    { name: "total_marks", label: "Total marks", type: "number", min: 1, required: true },
    { name: "status", label: "Status", choices: ["active", "closed"] },
    { name: "description", label: "Description", type: "textarea" },
  ],
  columns: [["Class", "className"], ["Subject", "subjectName"], ["Due date", "due_date"], ["Marks", "total_marks"]],
  toRow: (item, nameOf) => ({
    name: item.title,
    className: nameOf("classes", item.class_obj),
    subjectName: nameOf("subjects", item.subject),
  }),
};

export const SUBMISSIONS = {
  title: "Submissions",
  noun: "Submission",
  url: "/assignments/submissions/",
  lookups: { assignments: "/assignments/assignments/", students: STUDENTS },
  nameLabel: "Student",
  statusKey: "status",
  fields: [
    { name: "assignment", label: "Assignment", lookup: "assignments", required: true },
    studentField,
    { name: "status", label: "Status", choices: ["submitted", "late"] },
    { name: "marks_obtained", label: "Marks obtained", type: "number", min: 0 },
    { name: "file", label: "File", type: "file", accept: ".pdf,.doc,.docx,.txt,.png,.jpg,.jpeg,.zip" },
  ],
  columns: [["Assignment", "assignmentName"], ["Marks", "marks_obtained"]],
  toRow: (item, nameOf) => ({
    name: nameOf("students", item.student),
    assignmentName: nameOf("assignments", item.assignment),
  }),
};

export const EXAM_LIST = {
  title: "Exams",
  noun: "Exam",
  url: EXAMS,
  lookups: SCHOOL_LOOKUPS,
  nameLabel: "Exam",
  fields: [
    { name: "name", label: "Name", required: true },
    { name: "exam_type", label: "Type", choices: ["term", "quiz", "annual"], required: true },
    classField,
    subjectField,
    teacherField,
    { name: "date", label: "Date", type: "date", required: true },
    { name: "total_marks", label: "Total marks", type: "number", min: 1, required: true },
    { name: "description", label: "Description", type: "textarea" },
  ],
  columns: [["Type", "exam_type"], ["Class", "className"], ["Subject", "subjectName"], ["Date", "date"], ["Marks", "total_marks"]],
  toRow: (item, nameOf) => ({
    className: nameOf("classes", item.class_obj),
    subjectName: nameOf("subjects", item.subject),
  }),
};

export const QUESTIONS = {
  title: "Questions",
  noun: "Question",
  url: "/exams/questions/",
  lookups: { exams: EXAMS },
  nameLabel: "Question",
  fields: [
    examField,
    { name: "question_type", label: "Type", choices: ["mcq", "short", "long"], required: true },
    { name: "marks", label: "Marks", type: "number", min: 1, required: true },
    { name: "correct_answer", label: "Correct answer" },
    { name: "question_text", label: "Question", type: "textarea", required: true },
    { name: "answer_text", label: "Model answer", type: "textarea" },
  ],
  columns: [["Exam", "examName"], ["Type", "question_type"], ["Marks", "marks"]],
  toRow: (item, nameOf) => ({ name: item.question_text, examName: nameOf("exams", item.exam) }),
};

export const GRADE_SCALE = {
  title: "Grade scale",
  noun: "Grade",
  url: "/exams/grade-scale/",
  nameLabel: "Grade",
  fields: [
    { name: "grade", label: "Grade", required: true },
    { name: "min_percentage", label: "Minimum %", type: "number", min: 0, max: 100, step: "0.01", required: true },
    { name: "max_percentage", label: "Maximum %", type: "number", min: 0, max: 100, step: "0.01", required: true },
    { name: "gpa", label: "GPA", type: "number", min: 0, step: "0.01", required: true },
  ],
  columns: [["Minimum %", "min_percentage"], ["Maximum %", "max_percentage"], ["GPA", "gpa"]],
  toRow: (item) => ({ name: item.grade }),
};

export const STUDENT_ANSWERS = {
  title: "Student answers",
  noun: "Answer",
  url: "/exams/student-answers/",
  lookups: { exams: EXAMS, students: STUDENTS, questions: "/exams/questions/" },
  nameLabel: "Student",
  fields: [
    examField,
    studentField,
    { name: "question", label: "Question", lookup: "questions", required: true },
    { name: "selected_option", label: "Selected option" },
    { name: "answer_text", label: "Answer", type: "textarea" },
  ],
  columns: [["Exam", "examName"], ["Question", "questionText"]],
  toRow: (item, nameOf) => ({
    name: nameOf("students", item.student),
    examName: nameOf("exams", item.exam),
    questionText: nameOf("questions", item.question),
  }),
};

export const AI_CHECKS = {
  title: "AI checking",
  noun: "AI check",
  url: "/exams/ai-auto-checking/",
  lookups: { exams: EXAMS, students: STUDENTS, teachers: TEACHERS },
  nameLabel: "Student",
  fields: [
    examField,
    studentField,
    { name: "ai_score", label: "AI score", type: "number", step: "0.01", required: true },
    { name: "confidence_score", label: "Confidence score", type: "number", step: "0.01", required: true },
    { name: "reviewed_by_teacher", label: "Reviewed by", lookup: "teachers" },
  ],
  columns: [["Exam", "examName"], ["AI score", "ai_score"], ["Confidence", "confidence_score"]],
  toRow: (item, nameOf) => ({
    name: nameOf("students", item.student),
    examName: nameOf("exams", item.exam),
  }),
};

/** Returns the grade whose percentage range contains the obtained marks. */
const gradeFor = (scale, marks, total) => {
  if (!total) return "";
  const percentage = (marks / total) * 100;
  const match = [...(scale || [])]
    .sort((a, b) => Number(b.min_percentage) - Number(a.min_percentage))
    .find((item) => percentage >= Number(item.min_percentage));
  return match?.grade || "";
};

export const RESULTS = {
  title: "Results",
  noun: "Result",
  url: "/exams/results/",
  lookups: { exams: EXAMS, students: STUDENTS, scale: "/exams/grade-scale/" },
  nameLabel: "Student",
  fields: [
    examField,
    studentField,
    { name: "marks_obtained", label: "Marks obtained", type: "number", min: 0, required: true },
  ],
  columns: [["Exam", "examName"], ["Marks", "marksText"], ["Grade", "gradeName"]],
  toRow: (item, nameOf, find) => {
    const total = find("exams", item.exam)?.total_marks;
    return {
      name: nameOf("students", item.student),
      examName: nameOf("exams", item.exam),
      marksText: total ? `${item.marks_obtained} / ${total}` : item.marks_obtained,
      gradeName: gradeFor(find.list("scale"), item.marks_obtained, total),
    };
  },
};

export const ATTENDANCE = {
  title: "Attendance",
  noun: "Attendance record",
  url: "/attendance/attendance/",
  lookups: { students: STUDENTS, teachers: TEACHERS },
  nameLabel: "Student",
  statusKey: "status",
  fields: [
    studentField,
    { name: "date", label: "Date", type: "date", required: true },
    { name: "status", label: "Status", choices: ["present", "absent", "late"], required: true },
    teacherField,
  ],
  columns: [["Date", "date"], ["Teacher", "teacherName"]],
  toRow: (item, nameOf) => ({
    name: nameOf("students", item.student),
    teacherName: nameOf("teachers", item.teacher),
  }),
};

export const BEHAVIOR_LOGS = {
  title: "Behavior Logs",
  noun: "Behavior log",
  url: "/attendance/behavior-logs/",
  lookups: { students: STUDENTS, teachers: TEACHERS },
  nameLabel: "Student",
  statusKey: "type",
  fields: [
    studentField,
    teacherField,
    { name: "date", label: "Date", type: "date", required: true },
    { name: "type", label: "Type", choices: ["positive", "negative"], required: true },
    { name: "severity", label: "Severity", choices: ["low", "medium", "high"], required: true },
    { name: "description", label: "Description", type: "textarea" },
    { name: "action_taken", label: "Action taken", type: "textarea" },
  ],
  columns: [["Date", "date"], ["Severity", "severity"], ["Teacher", "teacherName"], ["Description", "description"]],
  toRow: (item, nameOf) => ({
    name: nameOf("students", item.student),
    teacherName: nameOf("teachers", item.teacher),
  }),
};
