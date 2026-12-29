/**
 * Explains how to recover access. Passwords are reset by the school office
 * because online password reset is not available.
 */
import { Link } from "react-router-dom";
import { ArrowLeft, KeyRound } from "lucide-react";

function ForgotPassword() {
  return (
    <div className="w-full max-w-md mx-auto space-y-6 px-4 py-6 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50">
        <KeyRound className="h-7 w-7 text-indigo-600" aria-hidden="true" />
      </div>
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Forgot your password?</h2>
        <p className="mt-2 text-sm text-gray-600">
          Online password reset is not available yet. Please contact your school
          office to regain access to your account.
        </p>
      </div>
      <Link
        to="/login"
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-medium text-white hover:bg-indigo-700"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to sign in
      </Link>
    </div>
  );
}

export default ForgotPassword;
