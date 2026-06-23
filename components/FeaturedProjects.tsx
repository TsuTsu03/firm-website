import { projects } from "@/lib/projects";
import { SectionHeading } from "./ui/SectionHeading";
import { ProjectCard } from "./ui/ProjectCard";
import { Button } from "./ui/Button";
import { Reveal } from "./ui/Reveal";

export function FeaturedProjects() {
  const featured = projects.filter((p) => p.featured).slice(0, 6);

  return (
    <section id="projects" className="bg-concrete py-20 sm:py-28">
      <div className="container-x">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Our Work"
            title="Landmarks we've delivered across the country."
          />
          <Reveal className="hidden sm:block">
            <Button href="/projects" variant="outline" withArrow>
              View All Projects
            </Button>
          </Reveal>
        </div>

        {/* Desktop: structured masonry grid */}
        <div className="mt-12 hidden auto-rows-[260px] grid-cols-3 gap-5 lg:grid">
          {featured.map((p, i) => {
            const span =
              p.size === "tall"
                ? "row-span-2"
                : p.size === "wide"
                ? "col-span-2"
                : "";
            return (
              <Reveal key={p.slug} delay={(i % 3) * 70} className={span}>
                <ProjectCard project={p} className="h-full" />
              </Reveal>
            );
          })}
        </div>

        {/* Tablet: even 2-col grid */}
        <div className="mt-12 hidden grid-cols-2 gap-5 sm:grid lg:hidden">
          {featured.map((p) => (
            <ProjectCard key={p.slug} project={p} className="h-64" />
          ))}
        </div>

        {/* Mobile: swipeable gallery */}
        <div className="snap-x-scroll mt-10 -mx-5 gap-4 px-5 pb-2 sm:hidden">
          {featured.map((p) => (
            <ProjectCard
              key={p.slug}
              project={p}
              className="snap-item h-72 w-[82vw]"
            />
          ))}
        </div>

        <div className="mt-10 sm:hidden">
          <Button href="/projects" variant="outline" className="w-full" withArrow>
            View All Projects
          </Button>
        </div>
      </div>
    </section>
  );
}
