import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { MobileQuoteBar } from "@/components/MobileQuoteBar";
import { CtaBand } from "@/components/CtaBand";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Our Projects — Vertex Builders",
  description:
    "Explore landmark residential, commercial, and industrial projects delivered by Vertex Builders across the Philippines.",
};

export default function ProjectsPage() {
  return (
    <>
      <Nav />
      <main>
        {/* Page hero */}
        <section
          className="relative flex min-h-[52vh] items-end overflow-hidden bg-charcoal pb-12 pt-32"
          style={{
            backgroundImage:
              "linear-gradient(120deg, rgba(15,20,24,0.93), rgba(27,42,65,0.6)), url('https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=2000&q=75')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="pointer-events-none absolute inset-0 bp-grid opacity-50" />
          <div className="pointer-events-none absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-safety via-safety/40 to-transparent" />
          <div className="container-x relative">
            <span className="eyebrow eyebrow--light">Our Work</span>
            <h1 className="display mt-5 text-[2.6rem] leading-[0.95] text-white sm:text-6xl">
              Projects that define{" "}
              <span className="text-safety">skylines.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-concrete/80">
              A selection of landmark builds delivered nationwide — from BGC
              towers to Davao logistics hubs.
            </p>
          </div>
        </section>

        {/* Grid */}
        <section className="bg-concrete py-16 sm:py-24">
          <div className="container-x">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((p, i) => (
                <Reveal key={p.slug} delay={(i % 3) * 70}>
                  <ProjectCard project={p} className="h-80" />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <CtaBand />
      </main>
      <Footer />
      <MobileQuoteBar />
    </>
  );
}
