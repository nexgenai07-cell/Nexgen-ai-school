/**
 * Student choice list for forms that need a student record.
 */
import { listProfiles } from "@/api/people.api";
import { useAsyncData } from "@/hooks/admin/useAsyncData";

const loadStudents = () => listProfiles("student");

function StudentSelect({ value, onChange, className }) {
  const { data: students, loading, error } = useAsyncData(loadStudents, []);

  return (
    <select value={value || ""} onChange={(event) => onChange(Number(event.target.value) || "")} className={className}>
      <option value="">{loading ? "Loading..." : error || "Select student"}</option>
      {students.map((student) => (
        <option key={student.id} value={student.id}>
          {student.user_name} ({student.admission_no})
        </option>
      ))}
    </select>
  );
}

export default StudentSelect;
