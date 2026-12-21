"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";

export function useFreshForm() {
  const [formKey, setFormKey] = useState(0);
  const shouldReset = useRef(false);

  useLayoutEffect(
    () => () => {
      if (!shouldReset.current) return;
      shouldReset.current = false;
      setFormKey((key) => key + 1);
    },
    []
  );

  const resetOnLeave = useCallback(() => {
    shouldReset.current = true;
  }, []);

  return { formKey, resetOnLeave };
}
