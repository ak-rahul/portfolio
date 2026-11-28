"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { scrollToId } from "@/lib/utils";
import { site } from "@/data/site";
import { credentials } from "@/data/about";

export default function Hero() {
  return (
    <section
      id="home"
      className="px-5 sm:px-8 pt-32 pb-24 md:pt-44 md:pb-32"
    >
      <div className="max-w-6xl mx-auto hero-fade-in">
        {/* Eyebrow */}
        <div className="flex items-center gap-2.5 mb-6">
          <span className="bullet-square" aria-hidden="true" />
          <span className="text-sm font-medium text-primary">{site.availability}</span>
        </div>

        {/* Asymmetric grid: name/role left, description right */}
        <div className="grid md:grid-cols-12 gap-8 md:gap-10 items-start">
          <div className="md:col-span-7">
            <h1
              className="font-display font-semibold tracking-tight leading-[0.98]"
              style={{ fontSize: "clamp(3rem, 7.5vw, 6.5rem)" }}
            >
              {site.name}
            </h1>
            {/* A tagline, not a section heading — <p>, so the first h2 on
                the page is a real section (About). */}
            <p className="font-display italic font-medium text-2xl sm:text-3xl md:text-4xl leading-[1.1] tracking-[-0.01em] mt-4 text-muted-foreground">
              {site.role}
            </p>
          </div>

          <div className="md:col-span-5 sm:border-l sm:border-border sm:pl-6 md:pt-3">
            <p className="text-lg leading-relaxed">
              I build multi-agent AI systems in Python, mostly with{" "}
              <span className="text-primary font-medium">LangChain</span>,{" "}
              <span className="text-primary font-medium">LangGraph</span> and{" "}
              <span className="text-primary font-medium">RAG</span>.
            </p>

            {/* CTAs — flex-wrap (not a flex-col/sm:flex-row swap) so this
                degrades safely at any width: the `md:col-span-5` grid
                column is only ~245-300px wide right past the `sm:` 640px
                breakpoint (roughly 700-1000px viewports — real iPad-
                portrait and landscape-phone widths), too narrow for both
                buttons on one line at their natural width (~338px
                combined). A fixed sm:flex-row caused a real horizontal
                page overflow there; wrapping just stacks them instead,
                with no breakpoint to keep in sync with the grid. */}
            <div className="flex flex-wrap gap-3 mt-8">
              <Button
                onClick={() => scrollToId("projects")}
                className="group rounded-[var(--radius)] text-sm font-medium h-11 px-6"
              >
                View my work
                <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Button>
              <Button
                variant="outline"
                onClick={() => scrollToId("contact")}
                className="rounded-[var(--radius)] text-sm font-medium h-11 px-6"
              >
                Get in touch
              </Button>
            </div>

            <SocialLinks className="mt-8" />

            {/* Credentials */}
            <div className="chip-row mt-8 font-mono text-[11px] tracking-wide text-muted-foreground">
              {credentials.map((cert) => (
                <span key={cert} className="chip-dot">
                  {cert}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
