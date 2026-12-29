/**
 * Shown to signed in accounts that are waiting for the school to create their
 * profile. The status can be checked again without signing in a second time.
 */
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";
import { Hourglass, RefreshCw } from "lucide-react";
import { logoutUser, verifySession } from "@/store/auth/authThunks";
import { isAwaitingApproval } from "@/lib/approval";
import { getHomePath } from "@/lib/roles";

function PendingApproval() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, verified, role, user } = useSelector((state) => state.auth);
  const [checking, setChecking] = useState(false);
  const [message, setMessage] = useState("");

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (verified && !isAwaitingApproval(user)) return <Navigate to={getHomePath(role)} replace />;

  const handleCheck = async () => {
    setChecking(true);
    setMessage("");
    try {
      const account = await dispatch(verifySession()).unwrap();
      if (isAwaitingApproval(account.user)) setMessage("Your account is still waiting for approval.");
    } catch (error) {
      setMessage(error);
    } finally {
      setChecking(false);
    }
  };

  const handleSignOut = async () => {
    await dispatch(logoutUser());
    navigate("/login", { replace: true });
  };

  return (
    <div className="w-full max-w-md mx-auto space-y-5 px-4 py-6 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-50">
        <Hourglass className="h-7 w-7 text-amber-600" aria-hidden="true" />
      </div>
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Waiting for approval</h2>
      <p className="text-sm text-gray-600 break-words">
        {user?.email} is registered. You can use the portal after the school sets up your profile.
      </p>
      {message && (
        <p role="status" className="rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800">
          {message}
        </p>
      )}
      <button
        type="button"
        onClick={handleCheck}
        disabled={checking}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-600 px-4 py-3 text-sm font-medium text-white hover:bg-amber-700 disabled:opacity-60"
      >
        <RefreshCw className={`h-4 w-4 ${checking ? "animate-spin" : ""}`} aria-hidden="true" />
        Check status
      </button>
      <button type="button" onClick={handleSignOut} className="text-sm font-medium text-gray-500 hover:text-gray-700">
        Sign out
      </button>
    </div>
  );
}

export default PendingApproval;
