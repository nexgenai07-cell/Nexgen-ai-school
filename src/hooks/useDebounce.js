/**
 * Debounce hook, mainly useful for search inputs.
 */

import { useEffect, useState } from "react";

/**
 * Returns the value only after it has stopped changing for the given delay.
 *
 * @param {*} value Value to debounce.
 * @param {number} [delay] Waiting time in milliseconds.
 * @returns {*} The latest settled value.
 */
export function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // Restart the timer on every change and cancel the previous one.
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
