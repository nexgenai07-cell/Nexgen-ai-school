/**
 * Loads the signed in staff member's profile and works out whether the account
 * belongs to the HR department.
 */
import { useCallback } from "react";
import { useSelector } from "react-redux";
import { useAsyncData } from "@/hooks/admin/useAsyncData";
import api from "@/lib/axiosInstance";

const HR_DEPARTMENT = /^(hr|human resources?)$/i;

/** Leave requests need the employee record, which may not be linked on the profile itself. */
const loadProfile = async (userId) => {
  const { data } = await api.get("/users/staff/me/");
  if (data.employee) return data;
  const records = (await api.get("/hr/employees/")).data.results || [];
  return { ...data, employee: records.find((record) => record.user === userId)?.id ?? null };
};

export function useStaffProfile() {
  const userId = useSelector((state) => state.auth.user?.id);
  const load = useCallback(() => loadProfile(userId), [userId]);
  const { data, loading, error, reload } = useAsyncData(load, null);

  const me = data && {
    userId,
    staffId: data.id,
    employeeId: data.employee,
    isHr: HR_DEPARTMENT.test(String(data.department || "").trim()),
  };

  return { profile: data, me, loading, error, reload };
}
