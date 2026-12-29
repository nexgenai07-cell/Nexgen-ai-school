/**
 * Screens for canteen, security, library history and document records,
 * matching the fields the backend accepts.
 */
export const CATEGORIES = {
  title: "Categories",
  noun: "Category",
  url: "/canteen/categories/",
  nameLabel: "Name",
  fields: [
    { name: "name", label: "Name", required: true },
    { name: "description", label: "Description", type: "textarea" },
  ],
  columns: [["Description", "description"]],
  toRow: (item) => ({ name: item.name }),
};

export const MENU_ITEMS = {
  title: "Menu items",
  noun: "Menu item",
  url: "/canteen/menu-items/",
  lookups: { categories: "/canteen/categories/" },
  nameLabel: "Item",
  fields: [
    { name: "name", label: "Name", required: true },
    { name: "category", label: "Category", lookup: "categories" },
    { name: "price", label: "Price", type: "number", min: 0, step: "0.01", required: true },
    { name: "is_available", label: "Availability", choices: ["yes", "no"], required: true },
  ],
  columns: [["Category", "categoryName"], ["Price", "price"], ["Available", "available"]],
  toRow: (item, nameOf) => ({
    name: item.name,
    categoryName: nameOf("categories", item.category),
    available: item.is_available ? "yes" : "no",
    is_available: item.is_available ? "yes" : "no",
  }),
  prepare: (values) => ({ is_available: values.is_available !== "no" }),
};

export const ORDERS = {
  title: "Orders",
  noun: "Order",
  url: "/canteen/order-items/",
  lookups: { students: "/users/students/", items: "/canteen/menu-items/" },
  nameLabel: "Student",
  statusKey: "status",
  fields: [
    { name: "student", label: "Student", lookup: "students", required: true },
    { name: "menu_item", label: "Menu item", lookup: "items", required: true },
    { name: "quantity", label: "Quantity", type: "number", min: 1, required: true },
    { name: "order_date", label: "Order date", type: "date", required: true },
    { name: "status", label: "Status", choices: ["placed", "served", "cancelled"] },
  ],
  columns: [["Item", "itemName"], ["Quantity", "quantity"], ["Total", "total_amount"], ["Date", "order_date"]],
  toRow: (item, nameOf) => ({
    name: nameOf("students", item.student),
    itemName: nameOf("items", item.menu_item),
  }),
  // The unit price comes from the menu and the total follows the quantity.
  prepare: (values, find) => {
    const price = Number(find("items", Number(values.menu_item))?.price || 0);
    return { price: price.toFixed(2), total_amount: (price * Number(values.quantity || 1)).toFixed(2) };
  },
};

export const ENTRY_EXIT = {
  title: "Entry and exit",
  noun: "Entry record",
  url: "/security/entry-exit-logs/",
  lookups: { students: "/users/students/" },
  nameLabel: "Student",
  fields: [
    { name: "student", label: "Student", lookup: "students", required: true },
    { name: "entry_time", label: "Entry time", type: "datetime-local" },
    { name: "exit_time", label: "Exit time", type: "datetime-local" },
  ],
  columns: [["Entry", "entry"], ["Exit", "exit"]],
  toRow: (item, nameOf) => ({
    name: nameOf("students", item.student),
    entry: item.entry_time ? new Date(item.entry_time).toLocaleString() : "",
    exit: item.exit_time ? new Date(item.exit_time).toLocaleString() : "",
  }),
};

export const ISSUE_HISTORY = {
  title: "Issue history",
  noun: "History entry",
  url: "/library/book-issue-history/",
  lookups: { issues: "/library/book-issues/", books: "/library/books/", students: "/users/students/" },
  labels: {
    issues: (issue, find) =>
      `${find("books", issue.book)?.title || "Book"} - ${find("students", issue.student)?.name || "Student"}`,
  },
  nameLabel: "Issue",
  fields: [
    { name: "book_issue", label: "Book issue", lookup: "issues", required: true },
    { name: "status_old", label: "Old status" },
    { name: "status_new", label: "New status" },
    { name: "reason", label: "Reason", type: "textarea" },
  ],
  columns: [["Old status", "status_old"], ["New status", "status_new"], ["Reason", "reason"]],
  toRow: (item, nameOf) => ({ name: nameOf("issues", item.book_issue) }),
};

export const DOCUMENT_RECORDS = {
  title: "Document records",
  noun: "Document",
  url: "/documents/documents/",
  lookups: { users: "/users/users/", types: "/documents/document-types/" },
  nameLabel: "Owner",
  fields: [
    { name: "user", label: "Owner", lookup: "users", required: true },
    { name: "doc_type", label: "Document type", lookup: "types" },
    { name: "file", label: "File", type: "file" },
  ],
  columns: [["Type", "typeName"]],
  toRow: (item, nameOf) => ({
    name: nameOf("users", item.user),
    typeName: nameOf("types", item.doc_type),
  }),
};
