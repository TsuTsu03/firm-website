import Link from "next/link";
import { MapPin, ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";

export function ProjectCard({
  project,
  className = "",
}: {
  project: Project;
  className?: string;
}) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`group relative block overflow-hidden rounded-lg bg-charcoal ${className}`}
    >
      {/* photo */}
      <div
        className="absolute inset-0 bg-charcoal bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
        style={{ backgroundImage: `url('${project.image}')` }}
      />
      {/* base gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-transparent" />
      {/* hover wash */}
      <div className="absolute inset-0 bg-navy/0 transition-colors duration-300 group-hover:bg-navy/45" />

      {/* type tag */}
      <span className="absolute left-4 top-4 z-10 bg-safety px-3 py-1 font-heading text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink">
        {project.type}
      </span>

      {/* content */}
      <div className="relative z-10 flex h-full flex-col justify-end p-5 sm:p-6">
        <h3 className="font-heading text-xl font-semibold uppercase leading-tight tracking-tight text-white sm:text-2xl">
          {project.name}
        </h3>
        <p className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-concrete/80">
          <MapPin className="h-3.5 w-3.5 text-safety" />
          {project.location}
        </p>

        {/* reveal CTA */}
        <span className="mt-4 inline-flex translate-y-2 items-center gap-1.5 font-heading text-sm font-semibold uppercase tracking-wide text-safety opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          View Project
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}
