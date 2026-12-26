"use client";
import { useEffect, useState } from "react";

/** The value once it has stopped changing for `ms`. An empty value is passed on at once. */
export function useDebounced(value: string, ms = 150): string {
  const [settled, setSettled] = useState(value);
  useEffect(() => {
    if (!value) {
      setSettled(value);
      return;
    }
    const t = setTimeout(() => setSettled(value), ms);
    return () => clearTimeout(t);
  }, [value, ms]);
  return value ? settled : value;
}
