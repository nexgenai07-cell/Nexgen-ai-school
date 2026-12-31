/**
 * Record screens for analytics data and notification delivery, matching the
 * fields the backend accepts.
 */
const STUDENTS = "/users/students/";
const studentField = { name: "student", label: "Student", lookup: "students", required: true };
const studentName = (item, nameOf) => ({ name: nameOf("students", item.student) });

const record = (title, noun, path, config) => ({
  title,
  noun,
  url: `/analytics/${path}/`,
  lookups: { students: STUDENTS },
  nameLabel: "Student",
  toRow: studentName,
  ...config,
});

export const ANALYTICS_RECORDS = [
  record("Predictions", "Prediction", "predictions", {
    fields: [
      studentField,
      { name: "prediction_type", label: "Type", choices: ["risk", "grade", "performance"], required: true },
      { name: "value", label: "Value", required: true },
      { name: "prediction_date", label: "Date", type: "date", required: true },
      { name: "risk_score", label: "Risk score", type: "number", step: "0.01" },
      { name: "details", label: "Details", type: "textarea" },
    ],
    columns: [["Type", "prediction_type"], ["Value", "value"], ["Date", "prediction_date"]],
  }),
  record("Recommendations", "Recommendation", "recommendations", {
    statusKey: "status",
    fields: [
      studentField,
      { name: "type", label: "Type", choices: ["study_plan", "topic", "activity"], required: true },
      { name: "status", label: "Status", choices: ["pending", "accepted", "ignored"] },
      { name: "content", label: "Content", type: "textarea", required: true },
    ],
    columns: [["Type", "type"], ["Content", "content"]],
  }),
  record("Student goals", "Goal", "student-goals", {
    statusKey: "status",
    fields: [
      studentField,
      { name: "goal_type", label: "Type", choices: ["academic", "personal", "activity"], required: true },
      { name: "target", label: "Target", required: true },
      { name: "target_date", label: "Target date", type: "date" },
      { name: "progress", label: "Progress", type: "number", min: 0, max: 100 },
      { name: "status", label: "Status", choices: ["active", "completed"] },
    ],
    columns: [["Type", "goal_type"], ["Target", "target"], ["Progress", "progress"]],
  }),
  record("Skills", "Skill", "skill-mapping", {
    lookups: {},
    nameLabel: "Skill",
    toRow: (item) => ({ name: item.name }),
    fields: [
      { name: "name", label: "Name", required: true },
      { name: "category", label: "Category" },
      { name: "description", label: "Description", type: "textarea" },
    ],
    columns: [["Category", "category"]],
  }),
  record("Student skills", "Student skill", "student-skills", {
    lookups: { students: STUDENTS, skills: "/analytics/skill-mapping/" },
    toRow: (item, nameOf) => ({ name: nameOf("students", item.student), skillName: nameOf("skills", item.skill) }),
    fields: [
      studentField,
      { name: "skill", label: "Skill", lookup: "skills", required: true },
      { name: "proficiency_level", label: "Level", choices: ["beginner", "intermediate", "advanced"], required: true },
      { name: "acquired_on", label: "Acquired on", type: "date" },
    ],
    columns: [["Skill", "skillName"], ["Level", "proficiency_level"]],
  }),
  record("Parent engagement", "Engagement record", "parent-engagement", {
    lookups: { parents: "/users/parents/" },
    nameLabel: "Parent",
    toRow: (item, nameOf) => ({ name: nameOf("parents", item.parent) }),
    fields: [
      { name: "parent", label: "Parent", lookup: "parents", required: true },
      { name: "engagement_score", label: "Engagement score", type: "number" },
      { name: "ptm_attendance", label: "PTM attendance", type: "number" },
      { name: "response_rate", label: "Response rate", type: "number", step: "0.01" },
      { name: "interaction_score", label: "Interaction score", type: "number" },
    ],
    columns: [["Engagement", "engagement_score"], ["PTM attendance", "ptm_attendance"], ["Response rate", "response_rate"]],
  }),
  record("Snapshots", "Snapshot", "snapshots", {
    lookups: {},
    nameLabel: "Metric",
    toRow: (item) => ({ name: item.metric_name }),
    fields: [
      { name: "metric_name", label: "Metric", required: true },
      { name: "metric_value", label: "Value", type: "number", step: "0.01", required: true },
      { name: "date", label: "Date", type: "date", required: true },
      { name: "description", label: "Description", type: "textarea" },
    ],
    columns: [["Value", "metric_value"], ["Date", "date"]],
  }),
  record("Automation rules", "Rule", "automation-rules", {
    lookups: {},
    nameLabel: "Rule",
    toRow: (item) => ({ name: item.rule_name }),
    fields: [
      { name: "rule_name", label: "Name", required: true },
      { name: "condition", label: "Condition", required: true },
      { name: "action", label: "Action", required: true },
    ],
    columns: [["Condition", "condition"], ["Action", "action"]],
  }),
  record("Automation logs", "Log", "automation-logs", {
    lookups: { rules: "/analytics/automation-rules/" },
    labels: { rules: (rule) => rule.rule_name },
    nameLabel: "Rule",
    toRow: (item, nameOf) => ({ name: nameOf("rules", item.rule) }),
    fields: [
      { name: "rule", label: "Rule", lookup: "rules", required: true },
      { name: "result", label: "Result", type: "textarea" },
    ],
    columns: [["Result", "result"]],
  }),
];

export const DELIVERY_LOG = {
  title: "Delivery log",
  noun: "Log entry",
  url: "/communication/notification-log/",
  lookups: { notifications: "/communication/notifications/" },
  nameLabel: "Notification",
  statusKey: "status",
  fields: [
    { name: "notification", label: "Notification", lookup: "notifications", required: true },
    { name: "status", label: "Status", choices: ["sent", "delivered", "read", "failed"], required: true },
    { name: "sent_at", label: "Sent at", type: "datetime-local" },
    { name: "delivered_at", label: "Delivered at", type: "datetime-local" },
    { name: "read_at", label: "Read at", type: "datetime-local" },
  ],
  columns: [["Sent", "sent_at"], ["Read", "read_at"]],
  toRow: (item, nameOf) => ({ name: nameOf("notifications", item.notification) }),
};
