import { cn } from "@/lib/utils";

/** Hairline-underlined mono tech labels — this design's replacement for
 *  pill badges. Used on project cards, rows and the details dialog. */
export function TechTags({ tech, className }: { tech: string[]; className?: string }) {
  return (
    <div className={cn("flex flex-wrap gap-x-3 gap-y-2", className)}>
      {tech.map((t) => (
        <span key={t} className="tag-underline">
          {t}
        </span>
      ))}
    </div>
  );
}
