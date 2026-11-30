"use client";

import { ArrowUpRight, ExternalLink, Lock, X } from "lucide-react";
import { useRef, useState } from "react";

import { Reveal } from "@/components/motion/reveal";
import { ProjectMockup } from "@/components/sections/project-mockup";
import { ArrowBadge } from "@/components/ui/arrow-badge";
import { SocialIcon } from "@/components/ui/social-icon";
import { Tag } from "@/components/ui/tag";
import type { Project } from "@/data/types";
import { buttonVariants, cn } from "@/lib/utils";

function ProjectLinks({ project }: { project: Project }) {
  if (!project.liveUrl && !project.githubUrl) {
    return (
      <p className="relative z-10 inline-flex items-center gap-2 text-sm text-muted">
        <Lock className="size-4" aria-hidden="true" />
        {project.availability ?? "Private project"}
      </p>
    );
  }
  return (
    <div className="relative z-10 flex flex-wrap gap-3">
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants({ tone: "ink" })}
        >
          Live demo
          <span className="sr-only"> of {project.title} (opens in new tab)</span>
          <ArrowBadge icon={ExternalLink} />
        </a>
      )}
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants({ tone: "outline" })}
        >
          Source code
          <span className="sr-only"> of {project.title} (opens in new tab)</span>
          <span className="grid size-8 place-items-center">
            <SocialIcon icon="github" className="size-4" />
          </span>
        </a>
      )}
    </div>
  );
}

export function ProjectGallery({ projects }: { projects: Project[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const [selected, setSelected] = useState<Project | null>(null);

  function open(project: Project, trigger: HTMLElement) {
    triggerRef.current = trigger;
    setSelected(project);
    dialogRef.current?.showModal();
  }

  function close() {
    dialogRef.current?.close();
  }

  return (
    <>
      <ul className="grid gap-4 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal
            as="li"
            key={p.slug}
            delay={Math.min(i * 0.05, 0.2)}
            className={cn(p.featured && "md:col-span-2")}
          >
            <article
              className={cn(
                "group relative flex h-full flex-col overflow-hidden rounded-[12px] border border-border bg-bg transition-colors duration-[400ms] ease-power2 hover:border-fg",
                p.featured && "lg:flex-row",
              )}
            >
              <div
                className={cn(
                  "relative aspect-[16/9] w-full shrink-0 border-b border-border",
                  p.featured && "lg:aspect-auto lg:w-[52%] lg:border-r lg:border-b-0",
                )}
              >
                <ProjectMockup palette={p.palette} variant={p.featured ? "chat" : "dashboard"} />
              </div>

              <div className={cn("flex flex-1 flex-col p-6 sm:p-8", p.featured && "lg:p-10")}>
                <p className="text-micro text-accent">{p.category}</p>
                <h3 className={cn("mt-3 text-fg", p.featured ? "text-h1" : "text-h3")}>{p.title}</h3>
                <p className="mt-3 text-muted">{p.summary}</p>

                {p.featured && (
                  <dl className="mt-6 grid gap-4 border-t border-border pt-6 sm:grid-cols-2">
                    <div>
                      <dt className="text-micro text-accent">Problem</dt>
                      <dd className="mt-1.5 text-sm text-muted">{p.problem}</dd>
                    </div>
                    <div>
                      <dt className="text-micro text-accent">Solution</dt>
                      <dd className="mt-1.5 text-sm text-muted">{p.solution}</dd>
                    </div>
                  </dl>
                )}

                <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Tech stack">
                  {p.stack.slice(0, p.featured ? 8 : 5).map((s) => (
                    <li key={s}>
                      <Tag>{s}</Tag>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8">
                  <ProjectLinks project={p} />
                  <button
                    type="button"
                    onClick={(e) => open(p, e.currentTarget)}
                    aria-haspopup="dialog"
                    className="group/btn inline-flex min-h-11 items-center gap-3 text-sm font-medium text-fg after:absolute after:inset-0 after:content-['']"
                  >
                    View case study
                    <span className="sr-only">: {p.title}</span>
                    <ArrowBadge
                      icon={ArrowUpRight}
                      className="bg-surface transition-colors duration-[400ms] ease-power2 group-hover:bg-lime group-hover:text-on-lime"
                    />
                  </button>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-labelledby="project-dialog-title"
        onClose={() => triggerRef.current?.focus()}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="project-dialog m-auto max-h-[min(90dvh,56rem)] w-[min(calc(100vw-1.5rem),48rem)] overflow-hidden rounded-[12px] border border-border bg-bg p-0 text-fg"
      >
        {selected && (
          <div className="max-h-[min(90dvh,56rem)] overflow-y-auto overscroll-contain">
            <div className="relative aspect-[21/9] border-b border-border">
              <ProjectMockup palette={selected.palette} variant={selected.featured ? "chat" : "dashboard"} />
              <button
                type="button"
                onClick={close}
                autoFocus
                className="absolute top-3 right-3 grid size-11 place-items-center rounded-[8px] border border-border bg-bg text-fg transition-colors hover:border-fg"
              >
                <X className="size-5" aria-hidden="true" />
                <span className="sr-only">Close case study</span>
              </button>
            </div>
            <div className="p-6 sm:p-10">
              <p className="text-micro text-accent">{selected.category}</p>
              <h3 id="project-dialog-title" className="mt-3 text-h1">
                {selected.title}
              </h3>
              <p className="mt-4 text-lg text-muted">{selected.summary}</p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[8px] p-5 card">
                  <h4 className="text-micro text-accent">The problem</h4>
                  <p className="mt-2 text-sm text-muted">{selected.problem}</p>
                </div>
                <div className="rounded-[8px] p-5 card">
                  <h4 className="text-micro text-accent">The solution</h4>
                  <p className="mt-2 text-sm text-muted">{selected.solution}</p>
                </div>
              </div>

              <h4 className="mt-10 text-h3">What I delivered</h4>
              <ol className="mt-2 border-t border-border">
                {selected.highlights.map((h, i) => (
                  <li key={h.title} className="grid grid-cols-[2.5rem_1fr] border-b border-border py-4">
                    <span className="text-sm font-medium text-accent tabular-nums">0{i + 1}</span>
                    <div>
                      <p className="font-medium text-fg">{h.title}</p>
                      <p className="mt-1 text-sm text-muted">{h.text}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <h4 className="mt-10 text-h3">Tech stack</h4>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {selected.stack.map((s) => (
                  <li key={s}>
                    <Tag>{s}</Tag>
                  </li>
                ))}
              </ul>

              <div className="mt-10 border-t border-border pt-6">
                <ProjectLinks project={selected} />
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
