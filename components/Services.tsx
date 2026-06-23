import Link from "next/link";
import {
  Home,
  Building2,
  Factory,
  PencilRuler,
  Hammer,
  Plug,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { services } from "@/lib/services";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";

const iconMap: Record<string, LucideIcon> = {
  home: Home,
  building: Building2,
  factory: Factory,
  "pencil-ruler": PencilRuler,
  hammer: Hammer,
  plug: Plug,
};

export function Services() {
  return (
    <section id="services" className="bg-white py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="What We Build"
          title={
            <>
              End-to-end construction,
              <br className="hidden sm:block" /> under one accountable roof.
            </>
          }
          intro="Six core capabilities — engineered, project-managed, and delivered by in-house teams from groundbreaking to turnover."
        />

        <div className="mt-14 grid gap-px overflow-hidden rounded-lg bg-concrete-200 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = iconMap[s.icon];
            return (
              <Reveal
                key={s.slug}
                delay={(i % 3) * 80}
                className="group relative flex flex-col bg-white p-8 transition-colors duration-300 hover:bg-charcoal"
              >
                <span className="grid h-14 w-14 place-items-center bg-concrete text-charcoal transition-colors duration-300 group-hover:bg-safety group-hover:text-ink">
                  <Icon className="h-7 w-7" strokeWidth={1.6} />
                </span>
                <h3 className="mt-6 font-heading text-2xl font-semibold uppercase tracking-tight text-charcoal transition-colors duration-300 group-hover:text-white">
                  {s.title}
                </h3>
                <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-steel transition-colors duration-300 group-hover:text-concrete/75">
                  {s.desc}
                </p>
                <Link
                  href="/#contact"
                  className="mt-6 inline-flex items-center gap-1.5 font-heading text-sm font-semibold uppercase tracking-wide text-safety-700 transition-colors group-hover:text-safety"
                >
                  Learn more
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <span className="absolute right-6 top-8 font-heading text-sm font-semibold text-concrete-200 transition-colors group-hover:text-white/15">
                  0{i + 1}
                </span>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
