/**
 * Management screen shared by student, teacher, parent and staff profiles.
 */
import { useCallback, useState } from "react";
import { useSearchParams } from "react-router-dom";
import PageHeader from "@/components/layouts/PageHeader";
import ConfirmDialog from "@/components/admin/common/ConfirmModal";
import PeopleFormModal from "@/components/admin/people/PeopleFormModal";
import PeopleTable from "@/components/admin/people/PeopleTable";
import { emailField, nameField, passwordField, statusField } from "@/components/admin/people/fields";
import { PROFILE_CONFIG } from "@/config/profileFields";
import { useAsyncData } from "@/hooks/admin/useAsyncData";
import { getApiErrorMessage } from "@/utils/apiError";
import {
  createAccount,
  createProfile,
  deleteProfile,
  listAccounts,
  listProfiles,
  listResults,
  updateAccount,
  updateProfile,
} from "@/api/people.api";

const NEW_ACCOUNT = "new";

/** Converts form text into the types the backend expects. */
const toPayload = (fields, values) =>
  Object.fromEntries(
    fields.flatMap(({ name, type, source, options }) => {
      const value = values[name] ?? "";
      if (value === "") {
        if (type === "date" || source === "parents") return [[name, null]];
        // Blank numbers and choices are left out so the backend keeps its default.
        return type === "number" || options ? [] : [[name, ""]];
      }
      return [[name, source || type === "number" ? Number(value) : value]];
    })
  );

const loadData = async (role) => {
  const [profiles, accounts, classes, parents, students] = await Promise.all([
    listProfiles(role),
    listAccounts(),
    role === "student" ? listResults("/academics/classes/") : [],
    role === "student" ? listProfiles("parent") : [],
    role === "parent" ? listProfiles("student") : [],
  ]);
  const byId = new Map(accounts.map((account) => [account.id, account]));
  const used = new Set(profiles.map((profile) => profile.user));
  const rows = profiles.map((profile) => {
    const account = byId.get(profile.user) || {};
    return {
      ...profile,
      name: account.name || profile.user_name,
      email: account.email || "",
      status: account.status || profile.status || "active",
      children: students.filter((student) => student.parent === profile.id).length,
    };
  });
  return {
    rows,
    unassigned: accounts.filter((account) => account.role === role && !used.has(account.id)),
    options: {
      classes: classes.map((item) => ({ value: item.id, label: item.name })),
      parents: parents.map((item) => ({ value: item.id, label: item.user_name })),
    },
  };
};

const EMPTY = { rows: [], unassigned: [], options: { classes: [], parents: [] } };

function ProfilePage({ role }) {
  const config = PROFILE_CONFIG[role];
  const loader = useCallback(() => loadData(role), [role]);
  const { data, loading, error, reload } = useAsyncData(loader, EMPTY);
  const [searchParams, setSearchParams] = useSearchParams();
  const [editing, setEditing] = useState(null);
  const [removing, setRemoving] = useState(null);
  const [notice, setNotice] = useState("");
  const requestedUser = searchParams.get("user");

  const closeForm = () => {
    setEditing(null);
    if (requestedUser) setSearchParams({}, { replace: true });
  };

  const profileFields = config.fields.map((field) =>
    field.source ? { ...field, options: data.options[field.source] } : field
  );

  const isNew = editing === NEW_ACCOUNT || (!editing && Boolean(requestedUser));
  const accountPicker = {
    name: "account",
    label: "Login account",
    type: "select",
    required: true,
    options: [
      { value: NEW_ACCOUNT, label: "Create a new account" },
      ...data.unassigned.map((item) => ({ value: item.id, label: `${item.name} (${item.email})` })),
    ],
  };
  const onlyNew = (field) => ({ ...field, hidden: (values) => values.account !== NEW_ACCOUNT });
  const formFields = isNew
    ? [accountPicker, ...[nameField, emailField, passwordField].map(onlyNew), ...profileFields]
    : [nameField, emailField, statusField, ...profileFields];

  const save = async (values) => {
    const payload = toPayload(config.fields, values);
    if (isNew) {
      let userId = Number(values.account);
      if (values.account === NEW_ACCOUNT) {
        userId = (await createAccount({ ...values, role })).id;
      }
      try {
        await createProfile(role, userId, payload);
      } catch (err) {
        await reload();
        throw new Error(
          `${getApiErrorMessage(err)} The login account exists; close this form and choose it from the list to try again.`
        );
      }
    } else {
      await updateAccount(editing.user, values);
      await updateProfile(role, editing.id, payload);
    }
    setNotice(`${config.label} saved.`);
    closeForm();
    reload();
  };

  const remove = async () => {
    const record = removing;
    setRemoving(null);
    try {
      await deleteProfile(role, record.id);
      setNotice(`${config.label} profile deleted.`);
      reload();
    } catch (err) {
      setNotice(getApiErrorMessage(err));
    }
  };

  const initialValues = isNew ? { account: requestedUser || NEW_ACCOUNT } : editing;
  const showForm = !loading && (Boolean(editing) || Boolean(requestedUser));

  return (
    <div className="space-y-4 p-3 sm:p-4 lg:p-6">
      <PageHeader title={config.title} subtitle={`${data.rows.length} profiles`} />
      {notice && (
        <p role="status" className="rounded-xl bg-blue-50 px-4 py-3 text-sm text-blue-800">
          {notice}
        </p>
      )}
      <PeopleTable
        rows={data.rows}
        columns={config.columns}
        loading={loading}
        error={error}
        addLabel={`Add ${config.label}`}
        onAdd={() => setEditing(NEW_ACCOUNT)}
        onEdit={setEditing}
        onDelete={setRemoving}
        onRefresh={reload}
      />
      {showForm && (
        <PeopleFormModal
          title={isNew ? `Add ${config.label}` : `Edit ${config.label}`}
          fields={formFields}
          initialValues={initialValues}
          onSubmit={save}
          onClose={closeForm}
        />
      )}
      <ConfirmDialog
        isOpen={Boolean(removing)}
        title={`Delete ${config.label.toLowerCase()} profile`}
        message={`Delete the profile of ${removing?.name}? The login account is kept.`}
        confirmText="Delete"
        variant="danger"
        onConfirm={remove}
        onCancel={() => setRemoving(null)}
      />
    </div>
  );
}

export default ProfilePage;
