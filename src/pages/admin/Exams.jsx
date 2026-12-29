/**
 * Exam management with questions, grading, answers and AI checking.
 */
import { useState } from "react";
import PageHeader from "@/components/layouts/PageHeader";
import ResourcePage from "@/components/admin/common/ResourcePage";
import {
  AI_CHECKS,
  EXAM_LIST,
  GRADE_SCALE,
  QUESTIONS,
  STUDENT_ANSWERS,
} from "@/config/academicResources";

const TABS = [EXAM_LIST, QUESTIONS, GRADE_SCALE, STUDENT_ANSWERS, AI_CHECKS];

function Exams() {
  const [active, setActive] = useState(EXAM_LIST);

  return (
    <div className="space-y-4">
      <PageHeader title="Exams" subtitle="Exams, questions and grading" />
      <div className="flex flex-wrap gap-2">
        {TABS.map((tab) => (
          <button
            key={tab.url}
            type="button"
            onClick={() => setActive(tab)}
            aria-pressed={active === tab}
            className={`rounded-full px-4 py-2 text-sm font-medium ${
              active === tab ? "bg-blue-600 text-white" : "border border-gray-200 bg-white text-gray-700"
            }`}
          >
            {tab.title}
          </button>
        ))}
      </div>
      <ResourcePage key={active.url} {...active} header={false} />
    </div>
  );
}

export default Exams;
