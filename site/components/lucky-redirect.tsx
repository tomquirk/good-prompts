"use client";

import { useEffect } from "react";

/** Sends the visitor to a random prompt, replacing /lucky in history so Back works. */
export function LuckyRedirect({ paths }: { paths: string[] }) {
  useEffect(() => {
    const path = paths[Math.floor(Math.random() * paths.length)];
    if (path !== undefined) {
      globalThis.location.replace(path);
    }
  }, [paths]);

  return null;
}
