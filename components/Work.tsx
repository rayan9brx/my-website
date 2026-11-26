import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { MdNorthEast } from "react-icons/md";
import { HiOutlineCodeBracket } from "react-icons/hi2";
import { FaGithub } from "react-icons/fa";
import { projects, type Project } from "@/data/projects";
import { contact } from "@/data/contact";
import Reveal from "@/components/Reveal";

/** True when the image file exists in public/, so a missing file never shows a broken image. */
function imageExists(src: string | undefined): src is string {
  if (!src) return false;
  return existsSync(path.join(process.cwd(), "public", src));
}

function projectNumber(index: number): string {
  return String(index + 1).padStart(2, "0");
}

function ProjectLinks({ project }: { project: Project }) {
  if (!project.live && !project.github) {
    return <p className="text-sm text-muted">Links coming soon</p>;
  }
  const base =
    "inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
  return (
    <div className="flex flex-wrap gap-3">
      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} live site (opens in a new tab)`}
          className={`${base} bg-accent text-background hover:bg-accent/85`}
        >
          Live site
          <MdNorthEast aria-hidden className="text-base" />
        </a>
      )}
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} on GitHub (opens in a new tab)`}
          className={`${base} border border-border text-foreground hover:border-accent hover:text-accent`}
        >
          GitHub
          <MdNorthEast aria-hidden className="text-base" />
        </a>
      )}
    </div>
  );
}

function ToolPills({ tools }: { tools: string[] }) {
  return (
    <ul aria-label="Tools and features" className="flex flex-wrap gap-2">
      {tools.map((tool) => (
        <li
          key={tool}
          className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-foreground/80"
        >
          {tool}
        </li>
      ))}
    </ul>
  );
}

function Placeholder({ number }: { number: string }) {
  return (
    <div aria-hidden className="absolute inset-0 flex items-center justify-center bg-surface">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,color-mix(in_srgb,var(--accent)_18%,transparent),transparent_60%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] bg-[size:28px_28px] opacity-60" />
      <div className="relative flex flex-col items-center gap-2 text-accent/70">
        <HiOutlineCodeBracket className="text-4xl" />
        <span className="font-mono text-sm tracking-widest">{number}</span>
      </div>
    </div>
  );
}

/** 16/9 screenshot (or placeholder) that zooms slightly when its card is hovered. */
function Screenshot({
  project,
  number,
  featured,
  sizes,
}: {
  project: Project;
  number: string;
  featured: boolean;
  sizes: string;
}) {
  return (
    <div className="relative aspect-video w-full overflow-hidden">
      {imageExists(project.image) ? (
        <Image
          src={project.image}
          alt={`Screenshot of ${project.title}, ${project.type.toLowerCase()}`}
          fill
          sizes={sizes}
          loading={featured ? "eager" : "lazy"}
          fetchPriority={featured ? "high" : undefined}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      ) : (
        <Placeholder number={number} />
      )}
    </div>
  );
}

function ProjectHeader({ project, number, headingId, large }: {
  project: Project;
  number: string;
  headingId: string;
  large: boolean;
}) {
  return (
    <div className="flex items-start gap-4">
      <span
        aria-hidden
        className={`font-bold leading-none text-accent/30 ${large ? "text-5xl lg:text-6xl" : "text-4xl"}`}
      >
        {number}
      </span>
      <div>
        <h3
          id={headingId}
          className={`font-bold tracking-tight ${large ? "text-2xl lg:text-3xl" : "text-xl"}`}
        >
          {project.title}
        </h3>
        <p className="mt-1 text-xs uppercase tracking-[0.15em] text-muted">{project.type}</p>
      </div>
    </div>
  );
}

const cardBase =
  "group rounded-2xl border border-border bg-surface/40 transition-[translate,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-[0_20px_50px_-20px_color-mix(in_srgb,var(--accent)_35%,transparent)] motion-reduce:transition-none motion-reduce:hover:translate-y-0";

function FeaturedProject({ project }: { project: Project }) {
  const number = projectNumber(0);
  const headingId = "project-1-title";
  return (
    <article
      aria-labelledby={headingId}
      className={`${cardBase} grid gap-8 p-5 sm:p-8 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-10`}
    >
      {/* Browser-window frame */}
      <div className="overflow-hidden rounded-xl border border-border bg-background shadow-[0_12px_40px_-12px_rgba(0,0,0,0.7)]">
        <div aria-hidden className="flex items-center gap-1.5 border-b border-border bg-surface px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-foreground/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-foreground/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-foreground/20" />
        </div>
        <Screenshot
          project={project}
          number={number}
          featured
          sizes="(min-width: 1024px) 55vw, 100vw"
        />
      </div>

      <div className="flex flex-col gap-5">
        <ProjectHeader project={project} number={number} headingId={headingId} large />
        <p className="leading-relaxed text-foreground/80">{project.description}</p>
        <ToolPills tools={project.tools} />
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const number = projectNumber(index);
  const headingId = `project-${index + 1}-title`;
  return (
    <article aria-labelledby={headingId} className={`${cardBase} flex h-full flex-col overflow-hidden`}>
      <div className="p-3 pb-0">
        <div className="overflow-hidden rounded-xl border border-border">
          <Screenshot
            project={project}
            number={number}
            featured={false}
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <ProjectHeader project={project} number={number} headingId={headingId} large={false} />
        <p className="text-sm leading-relaxed text-foreground/80">{project.description}</p>
        <ToolPills tools={project.tools} />
        <div className="mt-auto pt-2">
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  const [featured, ...rest] = projects;

  return (
    <section id="work" aria-labelledby="work-heading" className="mx-auto w-full max-w-6xl px-6 py-24">
      <Reveal className="mb-12">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 id="work-heading" className="text-4xl font-bold tracking-tight sm:text-5xl">
            My <span className="text-accent">Projects</span>
          </h2>
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open my GitHub profile"
            className="group/gh inline-flex shrink-0 items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium text-muted transition-colors hover:border-accent hover:text-accent focus-visible:border-accent focus-visible:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <FaGithub aria-hidden className="text-base" />
            GitHub
            <MdNorthEast
              aria-hidden
              className="text-sm transition-transform duration-200 group-hover/gh:-translate-y-0.5 group-hover/gh:translate-x-0.5 group-focus-visible/gh:-translate-y-0.5 group-focus-visible/gh:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover/gh:translate-x-0 motion-reduce:group-hover/gh:translate-y-0 motion-reduce:group-focus-visible/gh:translate-x-0 motion-reduce:group-focus-visible/gh:translate-y-0"
            />
          </a>
        </div>
        <p className="mt-3 max-w-2xl text-muted">
          A selection of things I have built, from full-stack web apps to tools powered by AI.
        </p>
      </Reveal>

      {featured && (
        <Reveal>
          <FeaturedProject project={featured} />
        </Reveal>
      )}

      {rest.length > 0 && (
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {rest.map((project, i) => (
            <Reveal key={project.title} delay={(i % 2) * 100} className="h-full">
              <ProjectCard project={project} index={i + 1} />
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}
