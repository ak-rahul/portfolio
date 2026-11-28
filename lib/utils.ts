import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

function scrollBehavior(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}

/** Scroll to a section by id with native smooth scrolling, leaving room
 *  for the fixed 64px nav (`offset`). Instant under reduced motion. */
export function scrollToId(id: string, offset = -64) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({ top, behavior: scrollBehavior() });
}

/** Scroll to the top of the page; instant under reduced motion. */
export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: scrollBehavior() });
}
