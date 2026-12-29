/**
 * Form fields of each role profile, matching what the backend accepts.
 * `columns` lists the values shown for a record in the profile tables.
 */
export const PROFILE_CONFIG = {
  student: {
    title: "Students",
    label: "Student",
    columns: [["Admission no", "admission_no"], ["Class", "class_name"], ["Parent", "parent_name"]],
    fields: [
      { name: "admission_no", label: "Admission number", required: true },
      { name: "class_obj", label: "Class", type: "select", source: "classes", required: true },
      { name: "parent", label: "Parent", type: "select", source: "parents" },
      { name: "gender", label: "Gender", type: "select", options: ["male", "female", "other"] },
      { name: "dob", label: "Date of birth", type: "date" },
      { name: "admission_date", label: "Admission date", type: "date" },
      { name: "phone", label: "Phone", type: "tel" },
      { name: "address", label: "Address" },
    ],
  },
  teacher: {
    title: "Teachers",
    label: "Teacher",
    columns: [["Subject", "subject_specialization"], ["Qualification", "qualification"], ["Phone", "phone"]],
    fields: [
      { name: "subject_specialization", label: "Subject specialization" },
      { name: "qualification", label: "Qualification" },
      { name: "experience", label: "Experience (years)", type: "number" },
      { name: "join_date", label: "Joining date", type: "date" },
      { name: "phone", label: "Phone", type: "tel" },
    ],
  },
  parent: {
    title: "Parents",
    label: "Parent",
    columns: [["Occupation", "occupation"], ["Phone", "phone"], ["Children", "children"]],
    fields: [
      { name: "occupation", label: "Occupation" },
      { name: "phone", label: "Phone", type: "tel" },
      { name: "address", label: "Address" },
    ],
  },
  staff: {
    title: "Staff",
    label: "Staff member",
    columns: [["Designation", "designation"], ["Department", "department"], ["Phone", "phone"]],
    fields: [
      { name: "designation", label: "Designation" },
      { name: "department", label: "Department" },
      { name: "join_date", label: "Joining date", type: "date" },
      { name: "phone", label: "Phone", type: "tel" },
    ],
  },
};
