import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  MapPin,
  Building2,
  CalendarDays,
  Banknote,
  User,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { MobileQuoteBar } from "@/components/MobileQuoteBar";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { projects, getProject } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project — Vertex Builders" };
  return {
    title: `${project.name} — Vertex Builders`,
    description: project.summary,
  };
}

export default async function ProjectDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const meta = [
    { icon: User, label: "Client", value: project.client },
    { icon: MapPin, label: "Location", value: project.location },
    { icon: Building2, label: "Type", value: project.type },
    { icon: CalendarDays, label: "Year", value: String(project.year) },
    { icon: Banknote, label: "Contract Value", value: project.value },
  ];

  const idx = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <>
      <Nav />
      <main>
        {/* Hero */}
        <section
          className="relative flex min-h-[68vh] items-end overflow-hidden bg-charcoal pb-12 pt-32"
          style={{
            backgroundImage: `linear-gradient(180deg, rgba(15,20,24,0.55) 0%, rgba(15,20,24,0.35) 45%, rgba(15,20,24,0.92) 100%), url('${project.image}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="pointer-events-none absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-safety via-safety/40 to-transparent" />
          <div className="container-x relative">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 font-heading text-sm font-medium uppercase tracking-wide text-concrete/80 transition-colors hover:text-safety"
            >
              <ArrowLeft className="h-4 w-4" /> All Projects
            </Link>
            <span className="mt-6 inline-block bg-safety px-3 py-1 font-heading text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink">
              {project.type}
            </span>
            <h1 className="display mt-4 max-w-3xl text-[2.4rem] leading-[0.95] text-white sm:text-6xl">
              {project.name}
            </h1>
            <p className="mt-4 flex items-center gap-2 text-lg text-concrete/80">
              <MapPin className="h-5 w-5 text-safety" />
              {project.location}
            </p>
          </div>
        </section>

        {/* Meta bar */}
        <section className="bg-navy">
          <div className="container-x grid grid-cols-2 gap-y-6 py-8 sm:grid-cols-3 lg:grid-cols-5">
            {meta.map((m) => (
              <div key={m.label} className="flex items-start gap-3 px-2">
                <m.icon className="mt-0.5 h-5 w-5 flex-none text-safety" />
                <div>
                  <p className="font-heading text-[0.68rem] font-medium uppercase tracking-[0.16em] text-concrete/55">
                    {m.label}
                  </p>
                  <p className="font-heading text-base font-semibold text-white">
                    {m.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Body */}
        <section className="bg-white py-16 sm:py-24">
          <div className="container-x grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
            <Reveal>
              <span className="eyebrow">Scope of Work</span>
              <h2 className="display mt-4 text-3xl text-charcoal sm:text-4xl">
                {project.summary}
              </h2>
              <div className="mt-6 space-y-5 text-[1.02rem] leading-relaxed text-steel">
                {project.description.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="rounded-lg border border-concrete-200 bg-concrete/40 p-7">
                <h3 className="font-heading text-lg font-semibold uppercase tracking-tight text-charcoal">
                  What we delivered
                </h3>
                <ul className="mt-5 space-y-3">
                  {project.scope.map((s) => (
                    <li key={s} className="flex gap-3 text-[0.95rem] text-charcoal/85">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-safety" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Gallery */}
          <div className="container-x mt-14">
            <span className="eyebrow">Gallery</span>
            {/* Desktop grid */}
            <div className="mt-6 hidden grid-cols-2 gap-4 sm:grid lg:grid-cols-3">
              {project.gallery.map((g, i) => (
                <Reveal
                  key={i}
                  delay={(i % 3) * 70}
                  className={`overflow-hidden rounded-lg ${
                    i === 0 ? "sm:col-span-2 lg:row-span-2" : ""
                  }`}
                >
                  <div
                    className={`bg-charcoal bg-cover bg-center transition-transform duration-700 hover:scale-105 ${
                      i === 0 ? "h-full min-h-[260px]" : "h-56"
                    }`}
                    style={{ backgroundImage: `url('${g}')` }}
                  />
                </Reveal>
              ))}
            </div>
            {/* Mobile swipe */}
            <div className="snap-x-scroll mt-6 -mx-5 gap-3 px-5 pb-2 sm:hidden">
              {project.gallery.map((g, i) => (
                <div
                  key={i}
                  className="snap-item h-60 w-[80vw] overflow-hidden rounded-lg bg-charcoal bg-cover bg-center"
                  style={{ backgroundImage: `url('${g}')` }}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="relative overflow-hidden bg-charcoal py-16 sm:py-20">
          <div className="pointer-events-none absolute inset-0 bp-grid opacity-40" />
          <div className="container-x relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <span className="eyebrow eyebrow--light">Your project next</span>
              <h2 className="display mt-4 max-w-2xl text-3xl text-white sm:text-5xl">
                Start your project with Vertex.
              </h2>
              <p className="mt-4 max-w-xl text-concrete/75">
                Tell us your scope and timeline — we&apos;ll come back with a
                clear plan and a ballpark estimate within one business day.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Button href="/#contact" size="lg" withArrow>
                Request a Quote
              </Button>
              <Button href={`/projects/${next.slug}`} size="lg" variant="outline-dark">
                Next Project
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <MobileQuoteBar />
    </>
  );
}
