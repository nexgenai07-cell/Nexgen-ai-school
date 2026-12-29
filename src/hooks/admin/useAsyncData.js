/**
 * Loads data for a screen and exposes its loading, error and reload state.
 */
import { useCallback, useEffect, useState } from "react";
import { getApiErrorMessage } from "@/utils/apiError";

export function useAsyncData(loader, initialValue) {
  const [state, setState] = useState({ data: initialValue, loading: true, error: "" });

  const reload = useCallback(async () => {
    setState((current) => ({ ...current, loading: true, error: "" }));
    try {
      const data = await loader();
      setState({ data, loading: false, error: "" });
    } catch (error) {
      setState((current) => ({ ...current, loading: false, error: getApiErrorMessage(error) }));
    }
  }, [loader]);

  useEffect(() => {
    reload();
  }, [reload]);

  return { ...state, reload };
}
