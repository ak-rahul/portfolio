"use client";

import { ArrowUp } from "lucide-react";
import { scrollToTop } from "@/lib/utils";
import { site } from "@/data/site";

/** One slim line under Contact. Contact already carries the links, so
 *  the footer doesn't repeat them. */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="px-5 sm:px-8">
      <div className="max-w-6xl mx-auto border-t border-border py-6 flex items-center justify-between gap-6">
        <p className="text-sm text-muted-foreground">
          © {year} {site.name}
        </p>
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="group flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors duration-150"
        >
          <ArrowUp
            className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
          Back to top
        </button>
      </div>
    </footer>
  );
}
