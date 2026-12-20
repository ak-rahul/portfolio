"use client";

import { useState } from "react";
import { ExternalLink, Github, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TechTags } from "@/components/ui/TechTags";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Project } from "@/types";
import { cn } from "@/lib/utils";

export default function ProjectDetailsDialog({
  project,
  onClose,
  returnFocusTo,
  instant = false,
}: {
  project: Project | null;
  onClose: () => void;
  /** The control that opened the dialog. Radix only restores focus on its
   *  own <DialogTrigger>, and this dialog is opened from plain buttons, so
   *  without this keyboard focus fell back to the top of the page. */
  returnFocusTo?: () => HTMLElement | null;
  /** Open without the enter animation: the loading placeholder is already
   *  on screen in the same place, so fading in again would flicker. */
  instant?: boolean;
}) {
  // Keep the last project rendered through the dialog's ~200ms close
  // animation — nulling `project` immediately on close would blank the
  // content out from under the still-animating dialog. Adjusting state
  // during render (React's sanctioned pattern for derived state) syncs it
  // before paint on open, without an effect's extra commit.
  const [displayed, setDisplayed] = useState<Project | null>(null);
  if (project && project !== displayed) {
    setDisplayed(project);
  }

  return (
    <Dialog open={!!project} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className={cn(
          "max-w-2xl w-[90vw] max-h-[85vh] overflow-y-auto p-5 sm:p-6 focus:outline-none",
          instant && "data-[state=open]:animate-none!"
        )}
        overlayClassName={instant ? "data-[state=open]:animate-none!" : undefined}
        // Focus the dialog itself on open rather than its first control
        // (the close button), so a mouse click doesn't open onto a focus
        // ring around the X. Keyboard users Tab straight into it.
        onOpenAutoFocus={(e) => {
          e.preventDefault();
          (e.currentTarget as HTMLElement).focus();
        }}
        onCloseAutoFocus={(e) => {
          const el = returnFocusTo?.();
          if (el) {
            e.preventDefault();
            el.focus();
          }
        }}
      >
        {displayed && (
          <>
            <DialogHeader className="pr-8">
              <DialogTitle className="font-display text-2xl text-foreground">
                {displayed.title}
              </DialogTitle>
              <DialogDescription className="text-muted-foreground">
                {displayed.description}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-5 pt-2">
              <p className="text-muted-foreground leading-relaxed text-sm">
                {displayed.longDescription}
              </p>

              <div>
                <h3 className="mono-label leading-normal text-muted-foreground mb-3">
                  Technologies used
                </h3>
                <TechTags tech={displayed.tech} />
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button asChild className="rounded-[var(--radius)]">
                  <a href={displayed.github} target="_blank" rel="noopener noreferrer">
                    <Github className="h-4 w-4 mr-2" aria-hidden="true" />
                    View on GitHub
                    <span className="sr-only"> (opens in new tab)</span>
                  </a>
                </Button>
                {displayed.demo && (
                  <Button variant="outline" asChild className="rounded-[var(--radius)]">
                    <a href={displayed.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 mr-2" aria-hidden="true" />
                      Live demo
                      <span className="sr-only"> (opens in new tab)</span>
                    </a>
                  </Button>
                )}
                {displayed.pypi && (
                  <Button variant="outline" asChild className="rounded-[var(--radius)]">
                    <a href={displayed.pypi} target="_blank" rel="noopener noreferrer">
                      <Package className="h-4 w-4 mr-2" aria-hidden="true" />
                      PyPI package
                      <span className="sr-only"> (opens in new tab)</span>
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
