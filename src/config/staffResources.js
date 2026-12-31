/**
 * Screens of the staff portal, grouped by area. Each area receives the signed in
 * staff member so that ownership rules match the backend permissions.
 */
import {
  CATEGORIES,
  DOCUMENT_RECORDS,
  ENTRY_EXIT,
  ISSUE_HISTORY,
  MENU_ITEMS,
  ORDERS,
} from "@/config/facilityResources";

const date = (value) => (value ? new Date(value).toLocaleDateString() : "");
const dateTime = (value) => (value ? new Date(value).toLocaleString() : "");
const yesNo = (value) => (value ? "yes" : "no");
const YES_NO = ["yes", "no"];
const count = (min) => ({ type: "number", min, step: "1" });

const required = (name, label, extra) => ({ name, label, required: true, ...extra });
const optional = (name, label, extra) => ({ name, label, ...extra });

/** Read only screen whose columns use the record's own keys unless mapped. */
const viewOnly = (title, url, nameLabel, nameKey, columns, extra = {}) => ({
  title,
  noun: title,
  url,
  nameLabel,
  fields: [],
  columns,
  readOnly: true,
  toRow: (item) => ({ name: item[nameKey] }),
  ...extra,
});

const endsBeforeStart = (start, end) => start && end && new Date(end) < new Date(start);

/* Student ids are suggested from records that already name the student. */
const STUDENT_SOURCES = {
  seats: "/transport/bus-students/",
  loans: "/library/book-issues/",
  meals: "/canteen/order-items/",
};
const studentField = required("student", "Student ID", {
  ...count(1),
  suggest: Object.keys(STUDENT_SOURCES).map((key) => [key, "student", "student_name"]),
});

const transport = () => [
  {
    title: "Buses",
    noun: "Bus",
    url: "/transport/buses/",
    nameLabel: "Bus number",
    statusKey: "status",
    fields: [
      required("bus_no", "Bus number"),
      required("capacity", "Capacity", count(1)),
      optional("status", "Status", { choices: ["active", "inactive"] }),
    ],
    columns: [["Capacity", "capacity"]],
    toRow: (item) => ({ name: item.bus_no }),
  },
  {
    title: "Routes",
    noun: "Route",
    url: "/transport/routes/",
    nameLabel: "Route",
    fields: [
      required("name", "Name"),
      optional("start_point", "Start point"),
      optional("end_point", "End point"),
      optional("description", "Description", { type: "textarea" }),
    ],
    columns: [["Start", "start_point"], ["End", "end_point"]],
    toRow: (item) => ({ name: item.name }),
  },
  {
    title: "Stops",
    noun: "Stop",
    url: "/transport/bus-stops/",
    lookups: { routes: "/transport/routes/" },
    nameLabel: "Stop",
    fields: [
      required("route", "Route", { lookup: "routes" }),
      required("name", "Name"),
      required("stop_order", "Stop order", count(1)),
    ],
    columns: [["Route", "route_name"], ["Order", "stop_order"]],
    toRow: (item) => ({ name: item.name }),
  },
  {
    title: "Student seats",
    noun: "Seat",
    url: "/transport/bus-students/",
    lookups: { ...STUDENT_SOURCES, buses: "/transport/buses/", stops: "/transport/bus-stops/" },
    labels: {
      buses: (bus) => bus.bus_no,
      stops: (stop) => `${stop.route_name} - ${stop.name}`,
    },
    nameLabel: "Student",
    fields: [
      studentField,
      required("bus", "Bus", { lookup: "buses" }),
      required("pickup_stop", "Pickup stop", { lookup: "stops" }),
      required("drop_stop", "Drop stop", { lookup: "stops" }),
    ],
    columns: [["Bus", "bus_number"], ["Pickup", "pickup_stop_name"], ["Drop", "drop_stop_name"]],
    toRow: (item) => ({ name: item.student_name }),
    validate: (values) =>
      String(values.pickup_stop) === String(values.drop_stop) && "Pickup and drop stops must be different.",
  },
  {
    title: "Attendance",
    noun: "Attendance",
    url: "/transport/transport-attendance/",
    lookups: { seats: "/transport/bus-students/" },
    labels: { seats: (seat) => `${seat.student_name} - ${seat.bus_number}` },
    nameLabel: "Student",
    fields: [
      required("bus_student", "Student seat", { lookup: "seats" }),
      required("date", "Date", { type: "date" }),
      required("boarded", "Boarded", { choices: YES_NO }),
      optional("boarding_time", "Boarding time", { type: "time" }),
      required("dropped", "Dropped", { choices: YES_NO }),
      optional("dropping_time", "Dropping time", { type: "time" }),
    ],
    columns: [["Bus", "bus_number"], ["Date", "date"], ["Boarded", "boardedText"], ["Dropped", "droppedText"]],
    toRow: (item) => ({ name: item.student_name, boardedText: yesNo(item.boarded), droppedText: yesNo(item.dropped) }),
    toForm: (item) => ({ boarded: yesNo(item.boarded), dropped: yesNo(item.dropped) }),
    prepare: (values) => ({ boarded: values.boarded === "yes", dropped: values.dropped === "yes" }),
  },
];

const library = (me) => [
  {
    title: "Books",
    noun: "Book",
    url: "/library/books/",
    nameLabel: "Title",
    fields: [
      required("title", "Title"),
      required("isbn", "ISBN"),
      optional("author", "Author"),
      optional("total_copies", "Total copies", count(0)),
      optional("available_copies", "Available copies", count(0)),
      optional("description", "Description", { type: "textarea" }),
    ],
    columns: [["Author", "author"], ["ISBN", "isbn"], ["Total", "total_copies"], ["Available", "available_copies"]],
    toRow: (item) => ({ name: item.title }),
    validate: (values) =>
      Number(values.available_copies || 0) > Number(values.total_copies || 0) &&
      "Available copies cannot exceed total copies.",
  },
  {
    title: "Book issues",
    noun: "Issue",
    url: "/library/book-issues/",
    lookups: { ...STUDENT_SOURCES, books: "/library/books/" },
    nameLabel: "Student",
    statusKey: "status",
    fields: [
      studentField,
      required("book", "Book", { lookup: "books" }),
      required("due_date", "Due date", { type: "date" }),
      optional("return_date", "Return date", { type: "date" }),
      optional("status", "Status", { choices: ["issued", "returned", "overdue"] }),
    ],
    columns: [["Book", "book_title"], ["Due", "due_date"], ["Returned", "return_date"], ["Fine", "fine"]],
    toRow: (item) => ({ name: item.student_name }),
    prepare: (values) => (values.return_date ? { status: "returned" } : {}),
    // Deleting an open issue would not return the copy to stock.
    canDelete: (item) => item.status === "returned",
  },
  {
    ...ISSUE_HISTORY,
    lookups: { issues: "/library/book-issues/" },
    labels: { issues: (issue) => `${issue.book_title} - ${issue.student_name}` },
    columns: [...ISSUE_HISTORY.columns, ["Changed by", "changed_by_name"]],
    toRow: (item) => ({ name: `${item.book_title} - ${item.student_name}` }),
    prepare: (values) => (values.id ? {} : { changed_by: me.userId }),
  },
];

const canteen = () => [
  CATEGORIES,
  { ...MENU_ITEMS, toForm: (item) => ({ is_available: yesNo(item.is_available) }) },
  {
    ...ORDERS,
    lookups: { ...STUDENT_SOURCES, items: "/canteen/menu-items/" },
    fields: [studentField, ...ORDERS.fields.filter((field) => field.name !== "student")],
    toRow: (item) => ({ name: item.student_name, itemName: item.item_name }),
  },
];

const security = (me) => [
  {
    title: "Visitors",
    noun: "Visitor",
    url: "/security/visitors/",
    nameLabel: "Visitor",
    fields: [
      required("name", "Name"),
      optional("phone", "Phone"),
      optional("purpose", "Purpose"),
      optional("in_time", "In time", { type: "datetime-local" }),
      optional("out_time", "Out time", { type: "datetime-local" }),
    ],
    columns: [["Phone", "phone"], ["Purpose", "purpose"], ["In", "inText"], ["Out", "outText"], ["Approved by", "approved_by_name"]],
    toRow: (item) => ({ name: item.name, inText: dateTime(item.in_time), outText: dateTime(item.out_time) }),
    validate: (values) => endsBeforeStart(values.in_time, values.out_time) && "Out time cannot be before in time.",
    // The backend requires the approving staff member on every visitor entry.
    prepare: (values) => ({ approved_by: values.approved_by || me.staffId }),
  },
  {
    title: "Access logs",
    noun: "Access log",
    url: "/security/access-logs/",
    lookups: { logs: "/security/access-logs/" },
    nameLabel: "User",
    fields: [
      required("user", "User ID", { ...count(1), suggest: [["logs", "user", "user_name"]] }),
      required("action", "Action"),
      required("via", "Via", { choices: ["web", "mobile", "app"] }),
      optional("device", "Device"),
      optional("ip_address", "IP address", { omitEmpty: true }),
    ],
    columns: [["Action", "action"], ["Via", "via"], ["Device", "device"], ["Time", "timeText"]],
    toRow: (item) => ({ name: item.user_name, timeText: dateTime(item.timestamp) }),
  },
  {
    ...ENTRY_EXIT,
    lookups: STUDENT_SOURCES,
    fields: [studentField, ...ENTRY_EXIT.fields.filter((field) => field.name !== "student")],
    toRow: (item) => ({ name: item.student_name, entry: dateTime(item.entry_time), exit: dateTime(item.exit_time) }),
    validate: (values) =>
      endsBeforeStart(values.entry_time, values.exit_time) && "Exit time cannot be before entry time.",
  },
];

const events = (me) => [
  {
    title: "Events",
    noun: "Event",
    url: "/events/events/",
    nameLabel: "Event",
    fields: [
      required("name", "Name"),
      required("event_type", "Type", { choices: ["academic", "sports", "other"] }),
      required("event_date", "Date", { type: "date" }),
      optional("location", "Location"),
      optional("max_participants", "Maximum participants", count(1)),
      optional("description", "Description", { type: "textarea" }),
    ],
    columns: [["Type", "event_type"], ["Date", "event_date"], ["Location", "location"], ["Organizer", "organizer_name"]],
    toRow: (item) => ({ name: item.name }),
    prepare: (values) => (values.id ? {} : { organizer: me.staffId }),
  },
  {
    title: "Registrations",
    noun: "Registration",
    url: "/events/event-participation/",
    lookups: { ...STUDENT_SOURCES, events: "/events/events/" },
    nameLabel: "Student",
    fields: [studentField, required("event", "Event", { lookup: "events" })],
    columns: [["Event", "event_name"]],
    toRow: (item) => ({ name: item.student_name }),
  },
];

const hr = (me) => {
  const isOwnPending = (leave) => leave.employee === me.employeeId && leave.status === "pending";
  return [
    {
      title: me.isHr ? "Leave requests" : "My leaves",
      noun: "Leave",
      url: "/hr/leaves/",
      nameLabel: "Employee",
      statusKey: "status",
      fields: [
        required("leave_type", "Leave type", {
          choices: ["sick", "casual", "annual", "maternity", "paternity", "unpaid"],
        }),
        required("start_date", "Start date", { type: "date" }),
        required("end_date", "End date", { type: "date" }),
        optional("reason", "Reason", { type: "textarea" }),
      ],
      columns: [["Type", "leave_type"], ["From", "start_date"], ["To", "end_date"], ["Reason", "reason"]],
      toRow: (item) => ({ name: item.employee_name }),
      canAdd: Boolean(me.employeeId),
      canEdit: isOwnPending,
      canDelete: isOwnPending,
      validate: (values) => endsBeforeStart(values.start_date, values.end_date) && "End date cannot be before start date.",
      prepare: (values) => (values.id || !me.employeeId ? {} : { employee: me.employeeId }),
    },
    viewOnly(me.isHr ? "Employees" : "My record", "/hr/employees/", "Employee", "user_name", [
      ["Designation", "designation"], ["Department", "department_name"], ["Joined", "join_date"],
      ["Salary", "salary"], ["Leave balance", "leave_balance"],
    ], { statusKey: "status" }),
    viewOnly("Payroll", "/hr/payroll/", "Employee", "employee_name", [
      ["Month", "month"], ["Basic", "basic_salary"], ["Allowances", "allowances"],
      ["Deductions", "deductions"], ["Net", "net_salary"], ["Paid on", "paid_date"],
    ]),
    viewOnly("Salary history", "/hr/salary-history/", "Employee", "employee_name", [
      ["Old salary", "old_salary"], ["New salary", "new_salary"], ["Changed by", "changed_by_name"], ["Reason", "reason"],
    ]),
    viewOnly("Leave history", "/hr/leave-history/", "Employee", "employee_name", [
      ["Old status", "status_old"], ["New status", "status_new"], ["Changed by", "changed_by_name"], ["Reason", "reason"],
    ]),
    viewOnly("Departments", "/hr/departments/", "Department", "name", [["Description", "description"]]),
  ];
};

const messages = (me) => [
  {
    title: "Messages",
    noun: "Message",
    url: "/communication/messages/",
    lookups: { history: "/communication/messages/", documents: "/documents/documents/" },
    nameLabel: "Subject",
    fields: [
      required("receiver", "Receiver user ID", {
        ...count(1),
        suggest: [
          ["history", "sender", "sender_name"],
          ["history", "receiver", "receiver_name"],
          ["documents", "user", "user_name"],
        ],
      }),
      optional("subject", "Subject"),
      required("message", "Message", { type: "textarea" }),
    ],
    columns: [["From", "sender_name"], ["To", "receiver_name"], ["Message", "message"], ["Sent", "sentText"], ["Read", "readText"]],
    toRow: (item) => ({ name: item.subject || "No subject", sentText: dateTime(item.sent_at), readText: yesNo(item.is_read) }),
    prepare: (values) => ({ sender: values.sender || me.userId }),
    canEdit: (item) => item.sender === me.userId,
    rowAction: {
      label: "Mark read",
      body: { is_read: true },
      show: (item) => item.receiver === me.userId && !item.is_read,
    },
  },
];

const notifications = (me) => [
  {
    title: "Notifications",
    noun: "Notification",
    url: "/communication/notifications/",
    nameLabel: "Title",
    fields: [
      required("user", "Recipient user ID", count(1)),
      required("title", "Title"),
      required("type", "Type", { choices: ["sms", "email", "push"] }),
      required("message", "Message", { type: "textarea" }),
    ],
    columns: [["Message", "message"], ["Type", "type"], ["Read", "readText"]],
    toRow: (item) => ({ name: item.title, readText: yesNo(item.is_read) }),
    rowAction: {
      label: "Mark read",
      body: { is_read: true },
      show: (item) => item.user === me.userId && !item.is_read,
    },
  },
  viewOnly("Delivery log", "/communication/notification-log/", "Notification", "notification_title", [
    ["Status", "status"], ["Sent", "sent_at"], ["Delivered", "delivered_at"], ["Read", "read_at"],
  ]),
];

const documents = (me) => [
  {
    ...DOCUMENT_RECORDS,
    lookups: { types: "/documents/document-types/" },
    fields: DOCUMENT_RECORDS.fields.filter((field) => field.name !== "user"),
    columns: [["Type", "doc_type_name"], ["Uploaded", "uploadedText"], ["Uploaded by", "uploaded_by_name"]],
    toRow: (item) => ({ name: item.user_name, uploadedText: date(item.uploaded_at) }),
    prepare: (values) => (values.id ? {} : { user: me.userId, uploaded_by: me.userId }),
    canEdit: (item) => item.user === me.userId,
    rowAction: undefined,
  },
  viewOnly("Document types", "/documents/document-types/", "Type", "name", [["Description", "description"]]),
];

const records = () => [
  viewOnly("Fee structures", "/finance/fee-structures/", "Title", "title", [
    ["Class", "class_name"], ["Amount", "amount"], ["Frequency", "frequency"],
  ]),
  viewOnly("Expenses", "/finance/expenses/", "Category", "category", [
    ["Amount", "amount"], ["Date", "date"], ["Method", "payment_method"], ["Paid by", "paid_by_name"], ["Description", "description"],
  ]),
  viewOnly("Grade scale", "/exams/grade-scale/", "Grade", "grade", [
    ["Minimum %", "min_percentage"], ["Maximum %", "max_percentage"], ["GPA", "gpa"],
  ]),
  viewOnly("Skills", "/analytics/skill-mapping/", "Skill", "name", [
    ["Category", "category"], ["Description", "description"],
  ]),
];

const logs = () => [
  viewOnly("Activity", "/logs/activity-logs/", "User", "user_name", [
    ["Action", "action"], ["Entity", "entity_type"], ["Record", "entity_id"], ["Time", "timestamp"],
  ]),
  viewOnly("Logins", "/logs/login-logs/", "User", "user_name", [
    ["Status", "status"], ["Device", "device"], ["Login", "login_time"], ["Logout", "logout_time"],
  ]),
  viewOnly("Errors", "/logs/error-logs/", "Error", "error_type", [
    ["Message", "error_message"], ["URL", "url"], ["User", "user_name"],
  ]),
];

export const STAFF_SECTIONS = {
  transport: { title: "Transport", build: transport },
  library: { title: "Library", build: library },
  canteen: { title: "Canteen", build: canteen },
  security: { title: "Security", build: security },
  events: { title: "Events", build: events },
  hr: { title: "Human Resources", build: hr },
  messages: { title: "Messages", build: messages },
  notifications: { title: "Notifications", build: notifications },
  documents: { title: "Documents", build: documents },
  records: { title: "School Records", build: records },
  logs: { title: "System Logs", build: logs },
};
