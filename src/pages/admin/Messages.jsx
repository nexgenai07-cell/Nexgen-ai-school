/**
 * Direct messages between the school's users.
 */
import { useMemo } from "react";
import { useSelector } from "react-redux";
import ResourcePage from "@/components/admin/common/ResourcePage";

const LOOKUPS = { users: "/users/users/" };
const COLUMNS = [["From", "senderName"], ["Subject", "subject"], ["Message", "message"]];
const FIELDS = [
  { name: "receiver", label: "To", lookup: "users", required: true },
  { name: "subject", label: "Subject" },
  { name: "message", label: "Message", type: "textarea", required: true },
];

const toRow = (item, nameOf) => ({
  name: nameOf("users", item.receiver),
  senderName: nameOf("users", item.sender),
});

function Messages() {
  const userId = useSelector((state) => state.auth.user?.id);
  // New messages are sent by the signed in user; editing keeps the original sender.
  const prepare = useMemo(() => (values) => ({ sender: values.sender || userId }), [userId]);

  return (
    <ResourcePage
      title="Messages"
      noun="Message"
      url="/communication/messages/"
      lookups={LOOKUPS}
      nameLabel="To"
      fields={FIELDS}
      columns={COLUMNS}
      toRow={toRow}
      prepare={prepare}
    />
  );
}

export default Messages;
