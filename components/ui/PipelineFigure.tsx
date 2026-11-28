import { cn } from "@/lib/utils";

/** A project's architecture as a hairline flow diagram: an ordered list of
 *  mono "nodes" joined by arrows, captioned like an editorial figure. It's
 *  an <ol>, not an SVG, so it wraps on narrow screens and screen readers
 *  read it as numbered steps. */
export function PipelineFigure({
  steps,
  figure,
  className,
}: {
  steps: string[];
  figure: number;
  className?: string;
}) {
  return (
    <figure className={cn("pipeline-figure", className)}>
      <ol className="pipeline">
        {steps.map((step) => (
          <li key={step}>
            <span>{step}</span>
          </li>
        ))}
      </ol>
      <figcaption className="mono-label text-muted-foreground mt-3 text-[0.65rem]">
        Fig. {String(figure).padStart(2, "0")} — How it works
      </figcaption>
    </figure>
  );
}
