"use client";

import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { scrollToId } from "@/lib/utils";
import { site } from "@/data/site";
import { headline, trace, proof } from "@/data/hero";

/** The hero's visual anchor: a terminal-style trace of an illustrative
 *  DrRepo run, framed like an exhibit with a "Fig." caption. It shows the
 *  agentic work instead of describing it. Static on purpose: the hero's
 *  one entrance animation (.hero-fade-in) covers it. */
function TraceExhibit() {
  return (
    <figure className="w-full">
      <div className="trace-card">
        <div className="trace-head">
          <span>{trace.title}</span>
          <span className="flex items-center gap-2 text-primary">
            <span className="bullet-square" aria-hidden="true" />
            done
          </span>
        </div>
        <div className="trace-body">
          <p className="trace-command">
            <span className="text-muted-foreground" aria-hidden="true">
              ${" "}
            </span>
            {trace.command}
          </p>
          <ol className="trace-steps">
            {trace.steps.map((step) => (
              <li key={step.stage}>
                <span className="trace-stage">{step.stage}</span>
                <span className="trace-detail">{step.detail}</span>
                <span className="trace-ok" aria-label="done">
                  ✓
                </span>
              </li>
            ))}
          </ol>
          <p className="trace-result">
            <span aria-hidden="true">→ </span>
            {trace.result}
          </p>
        </div>
      </div>
      <figcaption className="mono-label text-muted-foreground mt-3 text-[0.65rem]">
        {trace.caption}
      </figcaption>
    </figure>
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const washRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const section = sectionRef.current;
    const wash = washRef.current;
    if (!section || !wash) return;

    const handleMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      wash.style.setProperty("--wash-x", `${x * -18}px`);
      wash.style.setProperty("--wash-y", `${y * -18}px`);
    };
    section.addEventListener("mousemove", handleMove);
    return () => section.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="px-5 sm:px-8 pt-28 pb-16 md:pt-36 md:pb-20"
    >
      <div ref={washRef} className="ambient-wash" aria-hidden="true" />
      <div className="max-w-6xl mx-auto hero-fade-in">
        {/* Split at lg, not md: at tablet widths a 7/5 split squeezes both
            the headline and the trace card; stacked reads better there. */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="mono-label text-primary mb-6">{site.role}</p>

            <h1
              className="font-display font-semibold tracking-tight leading-[0.95]"
              style={{ fontSize: "clamp(3.25rem, 8vw, 6.75rem)" }}
            >
              {site.name}
            </h1>

            <p
              className="font-display italic font-medium leading-[1.12] tracking-[-0.01em] mt-6 max-w-[16ch]"
              style={{ fontSize: "clamp(1.75rem, 3.4vw, 2.75rem)" }}
            >
              {headline.statement}
            </p>

            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mt-5 max-w-xl">
              {headline.support}
            </p>

            {/* flex-wrap, never a flex-col/sm:flex-row breakpoint pair
                (that caused a real horizontal overflow at tablet widths). */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-5 mt-9">
              <div className="flex flex-wrap gap-3">
                <Button
                  onClick={() => scrollToId("projects")}
                  className="group rounded-[var(--radius)] font-mono text-xs uppercase tracking-[0.08em] h-11 px-6"
                >
                  View My Work
                  <ArrowRight
                    aria-hidden="true"
                    className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Button>
                <Button
                  variant="outline"
                  onClick={() => scrollToId("contact")}
                  className="rounded-[var(--radius)] font-mono text-xs uppercase tracking-[0.08em] h-11 px-6"
                >
                  Get In Touch
                </Button>
              </div>
              <SocialLinks />
            </div>
          </div>

          <div className="lg:col-span-5">
            <TraceExhibit />
          </div>
        </div>

        {/* Proof strip: status first, then credentials, as a hairline
            ledger row (same .bordered-grid vocabulary as About). */}
        <dl className="bordered-grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 mt-16 md:mt-20">
          <div className="p-5">
            <dt className="mono-label text-muted-foreground text-[0.65rem] flex items-center gap-2">
              <span className="bullet-square pulse-dot" aria-hidden="true" />
              Status
            </dt>
            <dd className="font-display font-semibold text-lg mt-2 text-primary">
              {site.availability}
            </dd>
          </div>
          {proof.map((item) => (
            <div key={item.label} className="p-5">
              <dt className="mono-label text-muted-foreground text-[0.65rem]">
                {item.label}
              </dt>
              <dd className="font-display font-semibold text-lg mt-2">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
