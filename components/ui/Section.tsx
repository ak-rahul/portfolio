import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

/** The page's single section header. Every section below the hero uses
 *  this — one size, one weight, one gap below — so no section invents its
 *  own heading style. */
export function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <Reveal className="mb-10 sm:mb-12">
      <h2 className="font-display font-semibold text-4xl sm:text-5xl leading-[1.05] tracking-[-0.015em]">
        {children}
      </h2>
    </Reveal>
  );
}

/** Small mono label above a group inside a section ("Experience",
 *  "More work"). */
export function SubHeading({ children, className }: { children: ReactNode; className?: string }) {
  return <h3 className={cn("mono-label text-muted-foreground mb-4", className)}>{children}</h3>;
}

/** A list of LedgerRows. Each row draws the hairline above itself; there
 *  is deliberately no closing line under the last row — the next section's
 *  own top rule does that job, and two parallel rules read as clutter. */
export function Ledger({ children, className }: { children: ReactNode; className?: string }) {
  return <Reveal className={className}>{children}</Reveal>;
}

/** The page's single list row: a small mono label in the left column
 *  (date, category, index, platform), the content on the right, and an
 *  optional `aside` pinned to the far right (actions, an arrow). On hover
 *  the label turns primary, and so does anything inside marked
 *  `group-hover/row:text-primary`. Pass `href` to make the whole row a
 *  link. */
export function LedgerRow({
  label,
  children,
  aside,
  href,
}: {
  label: ReactNode;
  children: ReactNode;
  aside?: ReactNode;
  href?: string;
}) {
  const body = (
    <>
      <div className="sm:col-span-3 mono-label text-[0.7rem] text-muted-foreground sm:pt-1.5 transition-colors duration-200 group-hover/row:text-primary">
        {label}
      </div>
      <div className="sm:col-span-9 flex flex-col sm:flex-row sm:items-start gap-4">
        <div className="flex-1 min-w-0">{children}</div>
        {aside && <div className="flex items-center gap-4 shrink-0 sm:pt-1">{aside}</div>}
      </div>
    </>
  );
  const rowClass = "group/row grid sm:grid-cols-12 gap-x-6 gap-y-2 py-6 border-t border-border";

  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={rowClass}>
      {body}
      <span className="sr-only"> (opens in new tab)</span>
    </a>
  ) : (
    <div className={rowClass}>{body}</div>
  );
}

/** Title line used inside a LedgerRow. */
export function RowTitle({ children }: { children: ReactNode }) {
  return (
    <p className="font-display font-semibold text-lg leading-snug transition-colors duration-200 group-hover/row:text-primary">
      {children}
    </p>
  );
}

/** Muted description line used inside a LedgerRow. */
export function RowText({ children }: { children: ReactNode }) {
  return <p className="text-sm text-muted-foreground leading-relaxed mt-1.5 max-w-2xl">{children}</p>;
}
