"use client";

import { ArrowUp } from "lucide-react";
import { scrollToTop } from "@/lib/utils";

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={scrollToTop}
      className="group flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors duration-150"
    >
      <ArrowUp
        className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
      Back to top
    </button>
  );
}
