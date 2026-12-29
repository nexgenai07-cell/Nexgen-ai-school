/**
 * Landing page for staff accounts, shown until the staff portal is available.
 */
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logoutUser } from "@/store/auth/authThunks";

function StaffHome() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

  const handleSignOut = async () => {
    await dispatch(logoutUser());
    navigate("/login", { replace: true });
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <section className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 text-center shadow-sm">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Staff account</h1>
        <p className="mt-2 text-sm text-gray-500 break-words">{user?.name || user?.email}</p>
        <p className="mt-4 text-sm text-gray-600">
          You are signed in. The staff portal is not available yet.
        </p>
        <button
          type="button"
          onClick={handleSignOut}
          className="mt-6 w-full rounded-xl bg-rose-600 px-4 py-3 text-sm font-medium text-white hover:bg-rose-700"
        >
          Sign out
        </button>
      </section>
    </main>
  );
}

export default StaffHome;
