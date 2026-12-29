/**
 * Accounts that registered but have no role profile yet. Creating the profile
 * approves the account; rejecting removes it.
 */
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { RefreshCw, Search, UserPlus, UserX } from "lucide-react";
import PageHeader from "@/components/layouts/PageHeader";
import ConfirmDialog from "@/components/admin/common/ConfirmModal";
import Pagination from "@/components/shared/Pagination";
import { usePagination } from "@/hooks/usePagination";
import { getApiErrorMessage } from "@/utils/apiError";
import { PROFILE_RESOURCES, deleteAccount, listPendingAccounts } from "@/api/people.api";

function PendingApprovals() {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [rejecting, setRejecting] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setAccounts(await listPendingAccounts());
    } catch (err) {
      setError(getApiErrorMessage(err, "Failed to load pending approvals."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleReject = async () => {
    const account = rejecting;
    setRejecting(null);
    try {
      await deleteAccount(account.id);
      setAccounts((current) => current.filter((item) => item.id !== account.id));
    } catch (err) {
      setError(getApiErrorMessage(err, "Failed to reject the account."));
    }
  };

  const term = search.trim().toLowerCase();
  const filtered = accounts.filter((account) =>
    [account.name, account.email, account.role].some((value) => value?.toLowerCase().includes(term))
  );
  const pagination = usePagination(filtered, 10);

  return (
    <div className="space-y-4">
      <PageHeader title="Pending Approvals" subtitle="Accounts waiting for a profile" />

      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" aria-hidden="true" />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by name, email or role"
            className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </label>
        <button
          type="button"
          onClick={load}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-60"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} aria-hidden="true" />
          Refresh
        </button>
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
          <p className="p-6 text-center text-sm text-gray-500">No accounts are waiting for approval.</p>
        ) : (
          <ul className="divide-y divide-gray-100">
            {pagination.pageItems.map((account) => (
              <li key={account.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="truncate font-semibold text-gray-900">{account.name || account.email}</p>
                  <p className="truncate text-sm text-gray-500">{account.email}</p>
                  <p className="text-xs font-medium capitalize text-blue-600">{account.role}</p>
                </div>
                <div className="flex shrink-0 flex-wrap gap-2">
                  <Link
                    to={`/admin/${PROFILE_RESOURCES[account.role]}?user=${account.id}`}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-700"
                  >
                    <UserPlus className="h-4 w-4" aria-hidden="true" />
                    Create profile
                  </Link>
                  <button
                    type="button"
                    onClick={() => setRejecting(account)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
                  >
                    <UserX className="h-4 w-4" aria-hidden="true" />
                    Reject
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
        <Pagination {...pagination} />
      </div>

      <ConfirmDialog
        isOpen={Boolean(rejecting)}
        onCancel={() => setRejecting(null)}
        onConfirm={handleReject}
        variant="danger"
        title="Reject account"
        message={`Remove the account for ${rejecting?.email}?`}
      />
    </div>
  );
}

export default PendingApprovals;
