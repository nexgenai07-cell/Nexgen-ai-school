/**
 * List, create, edit and delete screen for one backend resource, described by
 * its form fields and table columns. Related records are offered as choices.
 * A screen can be read only or limit which records may be changed.
 */
import { useCallback, useState } from "react";
import { Download } from "lucide-react";
import PageHeader from "@/components/layouts/PageHeader";
import ConfirmDialog from "@/components/admin/common/ConfirmModal";
import PeopleFormModal from "@/components/admin/people/PeopleFormModal";
import PeopleTable from "@/components/admin/people/PeopleTable";
import { useAsyncData } from "@/hooks/admin/useAsyncData";
import { getApiErrorMessage } from "@/utils/apiError";
import { downloadCsv } from "@/utils/downloadCsv";
import api from "@/lib/axiosInstance";

const NEW = "new";

const labelOf = (item) =>
  item.title || item.name || item.user_name || item.question_text || item.grade || `#${item.id}`;

const loadResource = async (url, lookups) => {
  const entries = Object.entries(lookups);
  const [records, ...related] = await Promise.all(
    [url, ...entries.map(([, path]) => path)].map(async (path) => (await api.get(path)).data.results)
  );
  return {
    records,
    lists: Object.fromEntries(entries.map(([key], index) => [key, related[index]])),
  };
};

/** Converts form values into the request body, using multipart only when a file is attached. */
const toBody = (fields, values) => {
  const body = {};
  fields.forEach(({ name, type, lookup, numeric, omitEmpty }) => {
    const value = values[name];
    if (omitEmpty && !value) return;
    if (type === "file") {
      if (value instanceof File) body[name] = value;
    } else if (value === "" || value === undefined || value === null) {
      if (type === "textarea" || !type || type === "text") body[name] = "";
      else if (lookup) body[name] = null;
    } else {
      if (type === "datetime-local") body[name] = new Date(value).toISOString();
      else body[name] = lookup || numeric || type === "number" ? Number(value) : value;
    }
  });
  if (!Object.values(body).some((value) => value instanceof File)) return body;

  const data = new FormData();
  Object.entries(body).forEach(([key, value]) => data.append(key, value ?? ""));
  return data;
};

/** Formats stored timestamps the way date and time inputs expect them. */
const toFormValues = (fields, record) => {
  const values = { ...record };
  fields
    .filter((field) => field.type === "datetime-local" && record[field.name])
    .forEach(({ name }) => {
      const date = new Date(record[name]);
      values[name] = new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
    });
  return values;
};

const EMPTY = { records: [], lists: {} };

const NO_LOOKUPS = {};

function ResourcePage({ title, noun, url, lookups = NO_LOOKUPS, fields, columns, nameLabel, toRow, statusKey, labels, prepare, header = true, readOnly = false, canAdd = true, canEdit, canDelete, validate, toForm, rowAction }) {
  const loader = useCallback(() => loadResource(url, lookups), [url, lookups]);
  const { data, loading, error, reload } = useAsyncData(loader, EMPTY);
  const [editing, setEditing] = useState(null);
  const [removing, setRemoving] = useState(null);
  const [notice, setNotice] = useState("");
  const isNew = editing === NEW;

  const find = (key, id) => data.lists[key]?.find((item) => item.id === id);
  const labelFor = (key, item) => (labels?.[key] ? labels[key](item, find) : labelOf(item));
  const nameOf = (key, id) => (find(key, id) ? labelFor(key, find(key, id)) : "");
  find.list = (key) => data.lists[key];
  const rows = data.records.map((record) => ({
    ...record,
    ...toRow(record, nameOf, find),
    status: statusKey ? record[statusKey] : undefined,
    record,
  }));

  // Known people are offered as suggestions where the full directory is not available.
  const suggestionsFor = (sources) => {
    const found = new Map();
    sources.forEach(([key, idKey, nameKey]) =>
      (data.lists[key] || []).forEach((item) => {
        if (item[idKey] && item[nameKey]) found.set(item[idKey], item[nameKey]);
      })
    );
    return [...found].map(([value, label]) => ({ value, label }));
  };

  const formFields = fields.map((field) => {
    if (field.suggest) return { ...field, suggestions: suggestionsFor(field.suggest) };
    if (field.lookup) {
      return {
        ...field,
        type: "select",
        options: (data.lists[field.lookup] || []).map((item) => ({ value: item.id, label: labelFor(field.lookup, item) })),
      };
    }
    if (field.choices) {
      return {
        ...field,
        type: "select",
        options: field.choices.map((value) => ({ value, label: value.charAt(0).toUpperCase() + value.slice(1) })),
      };
    }
    return field;
  });

  const save = async (values) => {
    const problem = validate?.(values);
    if (problem) throw new Error(problem);
    const draft = prepare ? { ...values, ...prepare(values, find) } : values;
    const body = toBody(prepare ? [...fields, ...Object.keys(prepare(values, find)).map((name) => ({ name }))] : fields, draft);
    const config = body instanceof FormData ? { headers: { "Content-Type": "multipart/form-data" } } : undefined;
    if (isNew) await api.post(url, body, config);
    else await api.patch(`${url}${editing.id}/`, body, config);
    setNotice(`${noun} saved.`);
    setEditing(null);
    reload();
  };

  const remove = async () => {
    const row = removing;
    setRemoving(null);
    try {
      await api.delete(`${url}${row.id}/`);
      setNotice(`${noun} deleted.`);
      reload();
    } catch (err) {
      setNotice(getApiErrorMessage(err));
    }
  };

  const runRowAction = async (row) => {
    try {
      await api.patch(`${url}${row.id}/`, rowAction.body);
      reload();
    } catch (err) {
      setNotice(getApiErrorMessage(err));
    }
  };

  const exportRows = () =>
    downloadCsv(
      `${title.toLowerCase().replace(/\s+/g, "-")}.csv`,
      [nameLabel, ...columns.map(([label]) => label)],
      rows.map((row) => [row.name, ...columns.map(([, key]) => row[key])])
    );

  return (
    <div className="space-y-4">
      {header && <PageHeader title={title} subtitle={`${rows.length} records`} />}
      {notice && (
        <p role="status" className="rounded-xl bg-blue-50 px-4 py-3 text-sm text-blue-800">
          {notice}
        </p>
      )}
      <PeopleTable
        rows={rows}
        columns={columns}
        nameLabel={nameLabel}
        showStatus={Boolean(statusKey)}
        loading={loading}
        error={error}
        addLabel={`Add ${noun}`}
        onAdd={!readOnly && canAdd ? () => setEditing(NEW) : undefined}
        onEdit={readOnly ? undefined : (row) => setEditing(row.record)}
        canEdit={canEdit && ((row) => canEdit(row.record))}
        onDelete={readOnly ? undefined : setRemoving}
        canDelete={canDelete && ((row) => canDelete(row.record))}
        rowAction={
          rowAction && {
            label: rowAction.label,
            show: (row) => rowAction.show(row.record),
            run: runRowAction,
          }
        }
        onRefresh={reload}
        extra={
          <button
            type="button"
            onClick={exportRows}
            disabled={!rows.length}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium disabled:opacity-60"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Export
          </button>
        }
      />
      {editing && (
        <PeopleFormModal
          title={isNew ? `Add ${noun}` : `Edit ${noun}`}
          fields={formFields}
          initialValues={isNew ? {} : toFormValues(fields, toForm ? { ...editing, ...toForm(editing) } : editing)}
          onSubmit={save}
          onClose={() => setEditing(null)}
        />
      )}
      <ConfirmDialog
        isOpen={Boolean(removing)}
        title={`Delete ${noun.toLowerCase()}`}
        message={`Delete "${removing?.name}"?`}
        confirmText="Delete"
        variant="danger"
        onConfirm={remove}
        onCancel={() => setRemoving(null)}
      />
    </div>
  );
}

export default ResourcePage;
