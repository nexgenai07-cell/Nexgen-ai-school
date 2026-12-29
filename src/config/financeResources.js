/**
 * Screens for payments, fee structures and HR history records, matching the
 * fields the backend accepts.
 */
const money = { type: "number", min: 0, step: "0.01" };

const feeLabel = (fee, find) => {
  const student = find("students", fee.student);
  const structure = find("structures", fee.fee_structure);
  return `${student?.name || "Student"} - ${structure?.title || "Fee"} (${fee.amount})`;
};

const employeeLabel = (employee, find) =>
  find("users", employee.user)?.name || employee.designation || `#${employee.id}`;

const FEE_LOOKUPS = {
  fees: "/finance/fees/",
  students: "/users/students/",
  structures: "/finance/fee-structures/",
};

const EMPLOYEE_LOOKUPS = { employees: "/hr/employees/", users: "/users/users/" };

export const PAYMENTS = {
  title: "Payments",
  noun: "Payment",
  url: "/finance/payments/",
  lookups: FEE_LOOKUPS,
  labels: { fees: feeLabel },
  nameLabel: "Student",
  fields: [
    { name: "fee", label: "Fee", lookup: "fees", required: true },
    { ...money, name: "amount_paid", label: "Amount paid", required: true },
    { name: "payment_date", label: "Payment date", type: "date", required: true },
    { name: "payment_method", label: "Method", choices: ["cash", "bank", "online"], required: true },
    // Transaction ids must be unique, so a blank value is never sent.
    { name: "transaction_id", label: "Transaction id", omitEmpty: true },
    { name: "receipt_no", label: "Receipt number", omitEmpty: true },
  ],
  columns: [["Fee", "feeTitle"], ["Amount", "amount_paid"], ["Date", "payment_date"], ["Method", "payment_method"], ["Receipt", "receipt_no"]],
  toRow: (item, nameOf, find) => {
    const fee = find("fees", item.fee);
    return {
      name: find("students", fee?.student)?.name || "Unknown student",
      feeTitle: find("structures", fee?.fee_structure)?.title || "Fee",
    };
  },
};

export const FEE_STRUCTURES = {
  title: "Fee structures",
  noun: "Fee structure",
  url: "/finance/fee-structures/",
  lookups: { classes: "/academics/classes/" },
  nameLabel: "Title",
  fields: [
    { name: "title", label: "Title", required: true },
    { name: "class_obj", label: "Class", lookup: "classes", required: true },
    { ...money, name: "amount", label: "Amount", required: true },
    { name: "frequency", label: "Frequency", choices: ["monthly", "quarterly", "yearly"], required: true },
    { name: "description", label: "Description", type: "textarea" },
  ],
  columns: [["Class", "className"], ["Amount", "amount"], ["Frequency", "frequency"]],
  toRow: (item, nameOf) => ({ name: item.title, className: nameOf("classes", item.class_obj) }),
};

export const FEE_HISTORY = {
  title: "Fee history",
  noun: "History entry",
  url: "/finance/fee-history/",
  lookups: FEE_LOOKUPS,
  labels: { fees: feeLabel },
  nameLabel: "Fee",
  fields: [
    { name: "fee", label: "Fee", lookup: "fees", required: true },
    { name: "old_status", label: "Old status" },
    { name: "new_status", label: "New status" },
    { ...money, name: "old_amount", label: "Old amount" },
    { ...money, name: "new_amount", label: "New amount" },
    { name: "reason", label: "Reason", type: "textarea" },
  ],
  columns: [["Old status", "old_status"], ["New status", "new_status"], ["Reason", "reason"]],
  toRow: (item, nameOf) => ({ name: nameOf("fees", item.fee) }),
};

export const SALARY_HISTORY = {
  title: "Salary history",
  noun: "Salary change",
  url: "/hr/salary-history/",
  lookups: EMPLOYEE_LOOKUPS,
  labels: { employees: employeeLabel },
  nameLabel: "Employee",
  fields: [
    { name: "employee", label: "Employee", lookup: "employees", required: true },
    { ...money, name: "old_salary", label: "Old salary" },
    { ...money, name: "new_salary", label: "New salary", required: true },
    { name: "reason", label: "Reason", type: "textarea" },
  ],
  columns: [["Old salary", "old_salary"], ["New salary", "new_salary"], ["Reason", "reason"]],
  toRow: (item, nameOf) => ({ name: nameOf("employees", item.employee) }),
};

export const LEAVE_HISTORY = {
  title: "Leave history",
  noun: "Leave change",
  url: "/hr/leave-history/",
  lookups: { leaves: "/hr/leaves/", ...EMPLOYEE_LOOKUPS },
  labels: {
    employees: employeeLabel,
    leaves: (leave, find) => {
      const employee = find("employees", leave.employee);
      const name = employee ? employeeLabel(employee, find) : "Employee";
      return `${name}: ${leave.leave_type} from ${leave.start_date}`;
    },
  },
  nameLabel: "Leave",
  fields: [
    { name: "leave", label: "Leave request", lookup: "leaves", required: true },
    { name: "status_old", label: "Old status" },
    { name: "status_new", label: "New status" },
    { name: "reason", label: "Reason", type: "textarea" },
  ],
  columns: [["Old status", "status_old"], ["New status", "status_new"], ["Reason", "reason"]],
  toRow: (item, nameOf) => ({ name: nameOf("leaves", item.leave) }),
};
