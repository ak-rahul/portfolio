"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** The current year, without a hydration mismatch. The prerendered HTML
 *  carries the build's year; useSyncExternalStore hydrates with that same
 *  value (getServerSnapshot) and then re-renders with the visitor's clock,
 *  so the footer is right on Jan 1 without a redeploy. Reading the clock
 *  straight into the render caused React error #418 once the year changed. */
export function CopyrightYear({ buildYear }: { buildYear: number }) {
  return useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => buildYear
  );
}
