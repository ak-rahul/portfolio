"use client";

import { useRef, useState } from "react";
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
        aria-label={`${project.title} source code on GitHub`}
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
          aria-label={`${project.title} live demo`}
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
          aria-label={`${project.title} on PyPI`}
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
  const openDetails = (project: Project) => {
    openerRef.current = document.activeElement as HTMLElement | null;
    setSelected(project);
    if (!ProjectDetailsDialog) {
      // A failed fetch (offline) clears the cache so the next click retries.
      loadDialog().then(
        (Dialog) => setDialog(() => Dialog),
        () => {
          dialogChunk = null;
          setSelected(null);
        }
      );
    }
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

      {ProjectDetailsDialog && (
        <ProjectDetailsDialog
          project={selected}
          onClose={() => setSelected(null)}
          returnFocusTo={() => openerRef.current}
        />
      )}
    </section>
  );
}
