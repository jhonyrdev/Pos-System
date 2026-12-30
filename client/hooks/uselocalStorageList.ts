// hooks/useLocalStorageList.ts
"use client";

import { useEffect, useState } from "react";

export function useLocalStorageList<T>(key: string, initial: T[]) {
  const [list, setList] = useState<T[]>(() => {
    if (typeof window === "undefined") return initial;
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : initial;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(list));
  }, [key, list]);

  return { list, setList };
}
