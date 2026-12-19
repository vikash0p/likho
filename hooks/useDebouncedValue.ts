"use client";

import { useEffect, useState } from "react";

const FORM_DEBOUNCE_MS = 300;

export function useDebouncedValue<T>(value: T, delay = FORM_DEBOUNCE_MS) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timeoutId = setTimeout(() => setDebouncedValue(value), delay);

    return () => clearTimeout(timeoutId);
  }, [value, delay]);

  return debouncedValue;
}
