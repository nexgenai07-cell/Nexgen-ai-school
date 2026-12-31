/**
 * Searchable, paginated record list. Shows a table on wide screens and stacked
 * cards on small screens, with loading, error and empty states.
 */
import { useState } from "react";
import { Edit2, Plus, RefreshCw, Search, Trash2 } from "lucide-react";
import Pagination from "@/components/shared/Pagination";
import { usePagination } from "@/hooks/usePagination";

const show = (value) => (value === 0 || value ? value : "-");

const StatusBadge = ({ status }) => (
  <span
    className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
      ["active", "present", "submitted", "completed", "positive"].includes(status) ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"
    }`}
  >
    {status}
  </span>
);

function PeopleTable({ rows, columns, loading, error, addLabel, onAdd, onEdit, onDelete, onRefresh, canDelete, canEdit, rowAction, nameLabel = "Name", showStatus = true, extra }) {
  const [search, setSearch] = useState("");
  const term = search.trim().toLowerCase();
  const filtered = rows.filter((row) =>
    [row.name, row.email, row.status, ...columns.map(([, key]) => row[key])].some((value) =>
      String(value ?? "").toLowerCase().includes(term)
    )
  );
  const pagination = usePagination(filtered, 10);

  const hasActions = Boolean(onEdit || onDelete || rowAction);

  const actions = (row) => (
    <div className="flex justify-end gap-1">
      {rowAction?.show(row) && (
        <button type="button" onClick={() => rowAction.run(row)} className="rounded-lg px-2 py-1 text-xs font-medium text-emerald-700 hover:bg-emerald-50">
          {rowAction.label}
        </button>
      )}
      {onEdit && (!canEdit || canEdit(row)) && (
        <button type="button" onClick={() => onEdit(row)} aria-label={`Edit ${row.name}`} className="rounded-lg p-2 text-blue-600 hover:bg-blue-50">
          <Edit2 className="h-4 w-4" />
        </button>
      )}
      {onDelete && (!canDelete || canDelete(row)) && (
        <button type="button" onClick={() => onDelete(row)} aria-label={`Delete ${row.name}`} className="rounded-lg p-2 text-red-600 hover:bg-red-50">
          <Trash2 className="h-4 w-4" />
        </button>
      )}
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="relative min-w-0 flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" aria-hidden="true" />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search"
            className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </label>
        <button type="button" onClick={onRefresh} disabled={loading} className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium disabled:opacity-60">
          <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} aria-hidden="true" />
          Refresh
        </button>
        {extra}
        {onAdd && (
          <button type="button" onClick={onAdd} className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700">
            <Plus className="h-4 w-4" aria-hidden="true" />
            {addLabel}
          </button>
        )}
      </div>

      {error && (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
        {loading ? (
          <p className="p-6 text-center text-sm text-gray-500">Loading...</p>
        ) : filtered.length === 0 ? (
          <p className="p-6 text-center text-sm text-gray-500">No records found.</p>
        ) : (
          <>
            <ul className="divide-y divide-gray-100 lg:hidden">
              {pagination.pageItems.map((row) => (
                <li key={row.id} className="space-y-2 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-gray-900">{row.name}</p>
                      <p className="truncate text-sm text-gray-500">{row.email}</p>
                    </div>
                    {actions(row)}
                  </div>
                  <dl className="grid grid-cols-2 gap-2 text-xs">
                    {columns.map(([label, key]) => (
                      <div key={key} className="min-w-0">
                        <dt className="text-gray-400">{label}</dt>
                        <dd className="truncate capitalize text-gray-700">{show(row[key])}</dd>
                      </div>
                    ))}
                  </dl>
                  {showStatus && <StatusBadge status={row.status} />}
                </li>
              ))}
            </ul>

            <div className="hidden overflow-x-auto lg:block">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                  <tr>
                    <th className="px-4 py-3">{nameLabel}</th>
                    {columns.map(([label, key]) => (
                      <th key={key} className="px-4 py-3">{label}</th>
                    ))}
                    {showStatus && <th className="px-4 py-3">Status</th>}
                    {hasActions && <th className="px-4 py-3 text-right">Actions</th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {pagination.pageItems.map((row) => (
                    <tr key={row.id}>
                      <td className="px-4 py-3">
                        <p className="font-medium text-gray-900">{row.name}</p>
                        <p className="text-gray-500">{row.email}</p>
                      </td>
                      {columns.map(([, key]) => (
                        <td key={key} className="px-4 py-3 capitalize">{show(row[key])}</td>
                      ))}
                      {showStatus && <td className="px-4 py-3"><StatusBadge status={row.status} /></td>}
                      {hasActions && <td className="px-4 py-3">{actions(row)}</td>}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
        <Pagination {...pagination} />
      </div>
    </div>
  );
}

export default PeopleTable;
