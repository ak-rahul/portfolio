"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ExternalLink, Github, Package } from "lucide-react";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading, SubHeading, Ledger, LedgerRow, RowTitle, RowText } from "@/components/ui/Section";
import { TechTags } from "@/components/ui/TechTags";
import { projects } from "@/data/projects";
import { Project } from "@/types";
import { cn } from "@/lib/utils";

// Radix Dialog + its content only matter once a visitor opens "Details", so
// that chunk isn't in the first-load bundle. It is fetched on intent (pointer
// over, or focus on, a "Details" button), so it's usually there by the click.
//
// One shared import() rather than next/dynamic: next/dynamic needs the
// import() inline in its call, and Turbopack gives each import() site its
// own tiny loader chunk, so a separate preload call warmed the wrong one and
// the click still paid a round trip. Its Suspense boundary also held the
// dialog back ~300ms after the chunk arrived. Keeping the loaded component
// in state avoids both: once loaded, the dialog opens on the click's frame.
type DialogComponent = typeof import("./ProjectDetailsDialog").default;
let dialogChunk: Promise<DialogComponent> | null = null;
const loadDialog = () =>
  (dialogChunk ??= import("./ProjectDetailsDialog").then((m) => m.default));
const preloadDialog = () => {
  void loadDialog();
};

// Text hidden behind a muted bar, one bar per wrapped line. `!` because
// .tag-underline sets its own colour outside Tailwind's layers.
const bar = "bg-muted text-transparent! box-decoration-clone";

/** Stand-in for the details dialog while its chunk is still loading after a
 *  click (slow connections only). It fades in after a 150ms delay
 *  (.dialog-skeleton), so on a normal connection it never shows. It sits
 *  exactly where the real dialog opens and already carries the project's
 *  title and description from data/; bars mark the rest. Escape or a click
 *  on the backdrop cancels. Portalled to <body> like the real dialog, out of
 *  the section's stacking context. */
function DialogSkeleton({
  project,
  onCancel,
  onShown,
}: {
  project: Project;
  onCancel: () => void;
  onShown: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onCancel();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCancel]);

  return createPortal(
    <div role="status">
      <span className="sr-only">Loading details for {project.title}</span>
      <div
        className="dialog-skeleton fixed inset-0 z-50 bg-foreground/40"
        onClick={onCancel}
        onAnimationStart={onShown}
      />
      <div
        aria-hidden="true"
        className="dialog-skeleton fixed left-1/2 top-1/2 z-50 grid w-[90vw] max-w-2xl -translate-x-1/2 -translate-y-1/2 gap-4 rounded-[var(--radius)] border bg-background p-5 shadow-lg sm:p-6"
      >
        <div className="flex flex-col space-y-1.5 pr-8">
          <p className="font-display text-2xl font-semibold leading-none tracking-tight">
            {project.title}
          </p>
          <p className="text-sm text-muted-foreground">{project.description}</p>
        </div>
        {/* Same layout as the dialog body, with the real text set
            transparent on a muted background: the bars follow the real
            line wraps, so the panel is the dialog's exact height and
            doesn't jump when the dialog replaces it. */}
        <div className="space-y-5 pt-2">
          <p className="text-sm leading-relaxed">
            <span className={bar}>{project.longDescription}</span>
          </p>
          <div>
            <p className="mono-label leading-normal text-muted-foreground mb-3">Technologies used</p>
            <div className="flex flex-wrap gap-x-3 gap-y-2">
              {project.tech.map((t) => (
                <span key={t} className={cn("tag-underline border-transparent!", bar)}>
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <div className="h-9 w-40 bg-muted" />
            {project.demo && <div className="h-9 w-32 bg-muted" />}
            {project.pypi && <div className="h-9 w-36 bg-muted" />}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

function ProjectIndex({ index, className }: { index: number; className?: string }) {
  return (
    <span className={cn("mono-label text-muted-foreground", className)}>
      {String(index).padStart(2, "0")}
    </span>
  );
}

const actionLinkClass =
  "flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-primary transition-colors duration-150";

function ProjectActions({
  project,
  onClick,
  detailsClassName,
}: {
  project: Project;
  onClick: () => void;
  detailsClassName?: string;
}) {
  return (
    <>
      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.title} source code on GitHub (opens in new tab)`}
        className={actionLinkClass}
      >
        <Github className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="link-grow">Code</span>
      </a>
      {project.demo && (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} live demo (opens in new tab)`}
          className={actionLinkClass}
        >
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="link-grow">Live</span>
        </a>
      )}
      {project.pypi && (
        <a
          href={project.pypi}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} on PyPI (opens in new tab)`}
          className={actionLinkClass}
        >
          <Package className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="link-grow">PyPI</span>
        </a>
      )}
      <button
        type="button"
        onClick={onClick}
        onPointerEnter={preloadDialog}
        onFocus={preloadDialog}
        className={cn(
          "group text-xs font-medium text-muted-foreground hover:text-primary transition-colors duration-150",
          detailsClassName
        )}
        aria-label={`View details for ${project.title}`}
      >
        Details{" "}
        <span
          aria-hidden="true"
          className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover/row:translate-x-1 group-hover/card:translate-x-1"
        >
          &rarr;
        </span>
      </button>
    </>
  );
}

function ProjectCard({
  project,
  index,
  onClick,
}: {
  project: Project;
  index: number;
  onClick: () => void;
}) {
  return (
    <Card className="group/card card-lift h-full flex flex-col">
      <CardHeader className="p-5 pb-0 sm:p-6 sm:pb-0">
        <div className="flex items-start gap-3">
          <ProjectIndex index={index} className="pt-1.5" />
          <h3 className="font-display font-semibold text-foreground text-xl sm:text-2xl leading-tight transition-colors duration-200 group-hover/card:text-primary">
            {project.title}
          </h3>
        </div>
      </CardHeader>

      {/* Description + tags */}
      <CardContent className="flex-1 px-5 pt-3 pb-5 sm:px-6 sm:pb-6">
        <p className="text-sm text-muted-foreground leading-relaxed mb-5">
          {project.description}
        </p>
        <TechTags tech={project.tech} />
      </CardContent>

      {/* Footer actions */}
      <CardFooter className="flex-wrap gap-x-4 gap-y-2 px-5 py-4 sm:px-6 border-t border-border">
        <ProjectActions project={project} onClick={onClick} detailsClassName="ml-auto" />
      </CardFooter>
    </Card>
  );
}

function ProjectRow({
  project,
  index,
  onClick,
}: {
  project: Project;
  index: number;
  onClick: () => void;
}) {
  return (
    <LedgerRow
      label={String(index).padStart(2, "0")}
      aside={<ProjectActions project={project} onClick={onClick} />}
    >
      <RowTitle>{project.title}</RowTitle>
      <RowText>{project.description}</RowText>
      <TechTags tech={project.tech} className="mt-3" />
    </LedgerRow>
  );
}

const spotlight = projects.filter((p) => p.featured);
const rest = projects.filter((p) => !p.featured);

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  // The dialog mounts once its chunk has loaded after the first "Details"
  // click, then stays mounted for the rest of the session (see loadDialog).
  const [ProjectDetailsDialog, setDialog] = useState<DialogComponent | null>(null);
  // Remember which control opened the dialog so focus can go back to it.
  const openerRef = useRef<HTMLElement | null>(null);
  // Whether the loading placeholder became visible; if it did, the real
  // dialog takes its place without replaying the enter animation.
  const skeletonShown = useRef(false);
  const [instant, setInstant] = useState(false);
  const openDetails = (project: Project) => {
    openerRef.current = document.activeElement as HTMLElement | null;
    setInstant(false);
    setSelected(project);
    if (!ProjectDetailsDialog) {
      skeletonShown.current = false;
      // A failed fetch (offline) clears the cache so the next click retries.
      loadDialog().then(
        (Dialog) => {
          setInstant(skeletonShown.current);
          setDialog(() => Dialog);
        },
        () => {
          dialogChunk = null;
          setSelected(null);
        }
      );
    }
  };
  const cancelLoading = () => setSelected(null);
  const markSkeletonShown = () => {
    skeletonShown.current = true;
  };

  return (
    <section id="projects" className="px-5 sm:px-8 section-rule">
      <div className="max-w-6xl mx-auto">
        <SectionHeading>Projects</SectionHeading>

        {/* Spotlight: projects marked `featured` in data/projects.ts */}
        <Reveal className="grid sm:grid-cols-2 gap-5">
          {spotlight.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i + 1}
              onClick={() => openDetails(project)}
            />
          ))}
        </Reveal>

        {/* Rest: the same ledger rows as About, Skills and Contact */}
        <SubHeading className="mt-16">More work</SubHeading>
        <Ledger>
          {rest.map((project, i) => (
            <ProjectRow
              key={project.id}
              project={project}
              index={i + spotlight.length + 1}
              onClick={() => openDetails(project)}
            />
          ))}
        </Ledger>
      </div>

      {selected && !ProjectDetailsDialog && (
        <DialogSkeleton project={selected} onCancel={cancelLoading} onShown={markSkeletonShown} />
      )}
      {ProjectDetailsDialog && (
        <ProjectDetailsDialog
          project={selected}
          onClose={() => setSelected(null)}
          returnFocusTo={() => openerRef.current}
          instant={instant}
        />
      )}
    </section>
  );
}
