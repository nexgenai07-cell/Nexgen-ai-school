/**
 * Login account management for every role in the school.
 */
import { useState } from "react";
import { useSelector } from "react-redux";
import PageHeader from "@/components/layouts/PageHeader";
import ConfirmDialog from "@/components/admin/common/ConfirmModal";
import PeopleFormModal from "@/components/admin/people/PeopleFormModal";
import PeopleTable from "@/components/admin/people/PeopleTable";
import { emailField, nameField, passwordField, statusField } from "@/components/admin/people/fields";
import { useAsyncData } from "@/hooks/admin/useAsyncData";
import { createAccount, deleteAccount, listAccounts, updateAccount } from "@/api/people.api";
import { ROLE_LABELS } from "@/lib/roles";
import { getApiErrorMessage } from "@/utils/apiError";

const roleField = {
  name: "role",
  label: "Role",
  type: "select",
  required: true,
  options: Object.entries(ROLE_LABELS).map(([value, label]) => ({ value, label })),
};

const TABS = [["all", "All"], ...Object.entries(ROLE_LABELS)];
const COLUMNS = [["Role", "role"]];
const NEW = "new";

function UserProfileManagement() {
  const { data: accounts, loading, error, reload } = useAsyncData(listAccounts, []);
  const currentUserId = useSelector((state) => state.auth.user?.id);
  const [tab, setTab] = useState("all");
  const [editing, setEditing] = useState(null);
  const [removing, setRemoving] = useState(null);
  const [notice, setNotice] = useState("");
  const isNew = editing === NEW;

  const save = async (values) => {
    if (isNew) await createAccount(values);
    else await updateAccount(editing.id, values);
    setNotice("Account saved.");
    setEditing(null);
    reload();
  };

  const remove = async () => {
    const account = removing;
    setRemoving(null);
    try {
      await deleteAccount(account.id);
      setNotice("Account deleted.");
      reload();
    } catch (err) {
      setNotice(getApiErrorMessage(err));
    }
  };

  const rows = tab === "all" ? accounts : accounts.filter((account) => account.role === tab);

  return (
    <div className="space-y-4">
      <PageHeader title="Users" subtitle={`${accounts.length} accounts`} />
      <div className="flex flex-wrap gap-2">
        {TABS.map(([value, label]) => (
          <button
            key={value}
            type="button"
            onClick={() => setTab(value)}
            aria-pressed={tab === value}
            className={`rounded-full px-4 py-2 text-sm font-medium ${
              tab === value ? "bg-blue-600 text-white" : "border border-gray-200 bg-white text-gray-700"
            }`}
          >
            {label} ({value === "all" ? accounts.length : accounts.filter((item) => item.role === value).length})
          </button>
        ))}
      </div>
      {notice && (
        <p role="status" className="rounded-xl bg-blue-50 px-4 py-3 text-sm text-blue-800">
          {notice}
        </p>
      )}
      <PeopleTable
        rows={rows}
        columns={COLUMNS}
        loading={loading}
        error={error}
        addLabel="Add user"
        onAdd={() => setEditing(NEW)}
        onEdit={setEditing}
        onDelete={setRemoving}
        onRefresh={reload}
        canDelete={(account) => account.id !== currentUserId}
      />
      {editing && (
        <PeopleFormModal
          title={isNew ? "Add user" : "Edit user"}
          fields={isNew ? [nameField, emailField, passwordField, roleField] : [nameField, emailField, statusField]}
          initialValues={isNew ? {} : editing}
          onSubmit={save}
          onClose={() => setEditing(null)}
        />
      )}
      <ConfirmDialog
        isOpen={Boolean(removing)}
        title="Delete account"
        message={`Delete the account of ${removing?.email}?`}
        confirmText="Delete"
        variant="danger"
        onConfirm={remove}
        onCancel={() => setRemoving(null)}
      />
    </div>
  );
}

export default UserProfileManagement;
