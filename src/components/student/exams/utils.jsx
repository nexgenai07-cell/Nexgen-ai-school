/**
 * Utils view.
 */

import { Calendar, Clock, CheckCircle, TrendingUp, TrendingDown, Minus } from "lucide-react";

// ─── Safe Name Resolution

/**
 * Loads subject name.
 */
export const getSubjectName = (exam) => {
  if (!exam) return "N/A";
  if (exam.subject_name && exam.subject_name !== 'null') return exam.subject_name;
  if (exam.subject) {
    if (typeof exam.subject === 'string') return exam.subject;
    if (exam.subject.name) return exam.subject.name;
    if (exam.subject.subject_name) return exam.subject.subject_name;
  }
  return "N/A";
};

/**
 * Loads class name.
 */
export const getClassName = (exam) => {
  if (!exam) return null;
  if (exam.class_name && exam.class_name !== 'null') return exam.class_name;
  if (exam.class_obj) {
    if (typeof exam.class_obj === 'string') return exam.class_obj;
    if (exam.class_obj.name) return exam.class_obj.name;
    if (exam.class_obj.class_name) return exam.class_obj.class_name;
  }
  return null;
};

/**
 * Loads teacher name.
 */
export const getTeacherName = (exam) => {
  if (!exam) return null;
  if (exam.teacher_name && exam.teacher_name !== 'null') return exam.teacher_name;
  if (exam.teacher) {
    if (typeof exam.teacher === 'string') return exam.teacher;
    if (exam.teacher.name) return exam.teacher.name;
    if (exam.teacher.teacher_name) return exam.teacher.teacher_name;
  }
  return null;
};

/**
 * Loads student name.
 */
export const getStudentName = (result) => {
  if (!result) return null;
  if (result.student_name && result.student_name !== 'null') return result.student_name;
  if (result.student) {
    if (typeof result.student === 'string') return result.student;
    if (result.student.name) return result.student.name;
    if (result.student.student_name) return result.student.student_name;
  }
  return null;
};

/**
 * Loads exam name.
 */
export const getExamName = (result) => {
  if (!result) return null;
  if (result.exam_name && result.exam_name !== 'null') return result.exam_name;
  if (result.exam) {
    if (typeof result.exam === 'string') return result.exam;
    if (result.exam.name) return result.exam.name;
    if (result.exam.exam_name) return result.exam.exam_name;
  }
  return null;
};

// ─── Helper Functions

/**
 * Loads exam status.
 */
export const getExamStatus = (exam) => {
  if (!exam?.date) return { 
    label: "Upcoming", 
    color: "bg-amber-100 text-amber-700", 
    icon: Calendar,
    gradient: "from-amber-400 to-orange-400"
  };
  
  const today = new Date();
  const examDate = new Date(exam.date);
  today.setHours(0, 0, 0, 0);
  examDate.setHours(0, 0, 0, 0);
  
  if (examDate < today) {
    return { 
      label: "Completed", 
      color: "bg-emerald-100 text-emerald-700", 
      icon: CheckCircle,
      gradient: "from-emerald-400 to-teal-400"
    };
  } else if (examDate.getTime() === today.getTime()) {
    return { 
      label: "Today", 
      color: "bg-blue-100 text-blue-700", 
      icon: Clock,
      gradient: "from-blue-400 to-indigo-400"
    };
  } else {
    return { 
      label: "Upcoming", 
      color: "bg-amber-100 text-amber-700", 
      icon: Calendar,
      gradient: "from-amber-400 to-orange-400"
    };
  }
};

/**
 * Loads performance icon.
 */
export const getPerformanceIcon = (percentage) => {
  if (percentage === null || percentage === undefined) return <Minus className="h-4 w-4 text-gray-400" />;
  if (percentage >= 80) return <TrendingUp className="h-4 w-4 text-emerald-600" />;
  if (percentage >= 60) return <Minus className="h-4 w-4 text-amber-600" />;
  return <TrendingDown className="h-4 w-4 text-rose-600" />;
};

/**
 * Loads days until.
 */
export const getDaysUntil = (dateString) => {
  if (!dateString) return "Soon";
  try {
    const examDate = new Date(dateString);
    const today = new Date();
    const diff = Math.ceil((examDate - today) / (1000 * 60 * 60 * 24));
    if (diff < 0) return "Past";
    if (diff === 0) return "Today";
    if (diff === 1) return "Tomorrow";
    return `In ${diff} days`;
  } catch {
    return "Soon";
  }
};
