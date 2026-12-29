/**
 * REGISTER PAGE
 *
 * Purpose: User registration form with role-based fields
 * Used by: All users (admin, teacher, student, parent)
 *
 * Features:
 * - Role selection cards (Teacher, Student, Parent)
 * - Dynamic form fields based on selected role
 * - Password strength indicator
 * - CNIC formatting for teachers
 * - Class selection for students
 * - Child roll number and relation for parents
 * - Redux integration for API calls
 * - Redirect to pending approval on success
 *
 * Flow:
 * 1. User selects role
 * 2. Fills common fields (name, email, password)
 * 3. Fills role-specific fields
 * 4. Submits → API call → Redirect to pending-approval
 *
 * Dependencies:
 * - Redux for auth state management
 * - React Router for navigation
 * - UI components (Input, Button, PasswordStrength)
 * - Formatter for CNIC formatting
 *
*/

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { registerSchema } from '@/schemas/auth.schema';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import {
  Mail, Eye, EyeOff, User, BookOpen,
  GraduationCap, Users,
  AlertCircle,
} from 'lucide-react';

import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import PasswordStrength from "@/components/shared/PasswordStrength";
import { registerUser } from "@/store/auth/authThunks";
import SchoolCodeField from "@/components/shared/SchoolCodeField";

// ─── Role cards config
const ROLES = [
  {
    key: 'teacher',
    label: 'Teacher',
    icon: GraduationCap,
    selected: 'border-purple-400 bg-purple-50 text-purple-700',
    unselected: 'border-gray-200 bg-gray-50 text-gray-500 hover:border-purple-300 hover:bg-purple-50',
    iconColor: 'text-purple-600',
  },
  {
    key: 'student',
    label: 'Student',
    icon: BookOpen,
    selected: 'border-emerald-400 bg-emerald-50 text-emerald-700',
    unselected: 'border-gray-200 bg-gray-50 text-gray-500 hover:border-emerald-300 hover:bg-emerald-50',
    iconColor: 'text-emerald-600',
  },
  {
    key: 'parent',
    label: 'Parent',
    icon: Users,
    selected: 'border-amber-400 bg-amber-50 text-amber-700',
    unselected: 'border-gray-200 bg-gray-50 text-gray-500 hover:border-amber-300 hover:bg-amber-50',
    iconColor: 'text-amber-600',
  },
];

// Submit button tone per role
const SUBMIT_TONE = {
  teacher: 'teacher',
  student: 'student',
  parent: 'parent',
};

/**
 * Register Component
 *
 * @component
 * @returns {JSX.Element} Rendered register page
*/
function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Redux state for loading and error
  const { loading, error } = useSelector((state) => state.auth);

  const [searchParams] = useSearchParams();
  const [selectedRole, setSelectedRole] = useState(() => {
    const requested = searchParams.get('role');
    return ROLES.some((role) => role.key === requested) ? requested : 'student';
  });
  const {
    watch,
    setValue,
    handleSubmit: validateAndSubmit,
    formState: { errors, isSubmitted },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
    // Common
    full_name: '',
    email: '',
    password: '',
    confirm_password: '',
    },
  });
  const form = watch();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [localError, setLocalError] = useState('');

  // ─── Handlers
  function handleChange(e) {
    let name, value;
    // Case 1: Standard DOM event (Input, Select native)
    if (e && e.target) {
      name = e.target.name;
      value = e.target.value;
    }
    // Case 2: Custom Select component passes { name, value } directly
    else if (e && typeof e === 'object' && 'name' in e && 'value' in e) {
      name = e.name;
      value = e.value;
    }
    // Case 3: Fallback
    else {
      console.warn('Unhandled event structure:', e);
      return;
    }
    setValue(name, value, {
      shouldValidate: isSubmitted,
    });
    setLocalError('');
  }

  /**
   * Event handler for submit.
   * Dispatches: registerUser.
   */
  async function handleSubmit(form) {
    setLocalError('');

    //  Map Frontend Role to Backend Role (Case Sensitive!)
    // Registration creates the login account only; the school creates the role profile.
    const userData = {
      name: form.full_name.trim(),
      email: form.email.trim(),
      password: form.password,
      role: selectedRole,
    };

    try {
      //  Dispatch Redux Thunk
      await dispatch(registerUser(userData)).unwrap();

      //  Success: Redirect
      navigate('/login', { state: { notice: 'Account created. Sign in to check your approval status.' } });
    } catch (err) {
      console.error('Registration failed:', err);
    }
  }

  // ─── Render
  return (
    <div className="w-full max-w-[95%] sm:max-w-md mx-auto space-y-4 sm:space-y-5 md:space-y-6 font-sans px-3 sm:px-4 py-4 sm:py-6 md:py-8">
      {/* Header*/}
      <div className="text-center">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">
          Create account
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-gray-500">
          Select your role and create your account. The school then approves your profile.
        </p>
      </div>

      {/* Role selector cards*/}
      <div>
        <label className="block text-[10px] sm:text-xs font-medium tracking-wide uppercase text-gray-400 mb-2 sm:mb-3">
          Select Role
        </label>
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {ROLES.map((role) => {
            const Icon = role.icon;
            const isSelected = selectedRole === role.key;

            return (
              <button
                key={role.key}
                type="button"
                onClick={() => {
                  setSelectedRole(role.key);
                  setLocalError('');
                }}
                className={`
                  flex flex-col items-center gap-1 sm:gap-1.5 rounded-lg sm:rounded-xl border-2 
                  py-2.5 sm:py-3 md:py-4 px-2 transition-all duration-150 cursor-pointer
                  ${isSelected ? role.selected : role.unselected}
                `}
              >
                <Icon
                  size={18}
                  className={isSelected ? role.iconColor : 'text-gray-400'}
                />
                <span className="text-[10px] sm:text-xs font-semibold">{role.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Error banner - Shows both Redux API error AND local validation error*/}
      {(error || localError) && (
        <div className="bg-red-50 border border-red-200 rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-red-500 flex-shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-red-700">{error || localError}</p>
        </div>
      )}

      <form noValidate onSubmit={validateAndSubmit(handleSubmit)} className="space-y-3 sm:space-y-4">
        <SchoolCodeField />

        {/* ── Common fields*/}
        <Input
          label="Full Name"
          type="text"
          name="full_name"
          placeholder="Muhammad Ali"
          tone={selectedRole}
          value={form.full_name}
          error={errors.full_name?.message}
          onChange={handleChange}
          leftIcon={<User className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
          required
          className="text-sm sm:text-base"
        />
        <Input
          label="Email"
          type="email"
          name="email"
          placeholder="you@school.edu"
          tone={selectedRole}
          value={form.email}
          error={errors.email?.message}
          onChange={handleChange}
          leftIcon={<Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
          required
          className="text-sm sm:text-base"
        />
        <Input
          label="Password"
          type={showPassword ? 'text' : 'password'}
          name="password"
          placeholder="Min. 8 characters"
          tone={selectedRole}
          value={form.password}
          error={errors.password?.message}
          onChange={handleChange}
          rightIcon={
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="text-gray-400 hover:text-gray-600 transition-colors p-1"
              tabIndex={-1}
            >
              {showPassword ? (
                <EyeOff className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              ) : (
                <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              )}
            </button>
          }
          required
          className="text-sm sm:text-base"
        />

        <div className="mt-1">
          <PasswordStrength password={form.password} />
        </div>

        <Input
          label="Confirm Password"
          type={showConfirm ? 'text' : 'password'}
          name="confirm_password"
          placeholder="Repeat password"
          tone={selectedRole}
          value={form.confirm_password}
          error={errors.confirm_password?.message}
          onChange={handleChange}
          rightIcon={
            <button
              type="button"
              onClick={() => setShowConfirm((v) => !v)}
              className="text-gray-400 hover:text-gray-600 transition-colors p-1"
              tabIndex={-1}
            >
              {showConfirm ? (
                <EyeOff className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              ) : (
                <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              )}
            </button>
          }
          required
          className="text-sm sm:text-base"
        />

        {/* Submit button*/}
        <Button
          type="submit"
          fullWidth
          loading={loading}
          tone={SUBMIT_TONE[selectedRole] || 'brand'}
          className="text-sm sm:text-base py-2.5 sm:py-3"
        >
          Create Account
        </Button>
      </form>

      {/* Sign in link*/}
      <p className="text-center text-[11px] sm:text-sm text-gray-500">
        Already have an account?{' '}
        <Link
          to="/login"
          className="font-medium text-blue-600 hover:text-blue-700 transition-colors"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}

export default Register;