import {
  CheckCircle2,
  BadgeCheck,
  ShieldCheck,
  FileCheck2,
  Lock,
} from "lucide-react";
import { valueProps, credentials } from "@/lib/site";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";

const badgeIcons = [BadgeCheck, ShieldCheck, FileCheck2, Lock];

export function WhyChooseUs() {
  return (
    <section id="why" className="relative overflow-hidden bg-charcoal py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bp-grid opacity-40" />
      <div className="pointer-events-none absolute -left-32 top-1/2 h-[36rem] w-[36rem] -translate-y-1/2 rounded-full bg-navy/40 blur-[120px]" />

      <div className="container-x relative grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        {/* Left — value props */}
        <div>
          <SectionHeading
            light
            eyebrow="Why Choose Vertex"
            title="The contractor you can put in front of your board."
            intro="Developers, enterprises, and LGUs choose Vertex because accountability, safety, and schedule are not negotiable line items — they're how we operate."
          />

          <ul className="mt-10 space-y-6">
            {valueProps.map((v, i) => (
              <Reveal
                as="li"
                key={v.title}
                delay={i * 80}
                className="flex gap-4"
              >
                <CheckCircle2 className="mt-0.5 h-6 w-6 flex-none text-safety" />
                <div>
                  <h3 className="font-heading text-lg font-semibold uppercase tracking-tight text-white">
                    {v.title}
                  </h3>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-concrete/70">
                    {v.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>

        {/* Right — credential badges */}
        <Reveal className="lg:pt-16">
          <div className="rounded-lg border border-white/10 bg-navy/40 p-8 backdrop-blur-sm">
            <p className="eyebrow eyebrow--light">Licensed & Accredited</p>
            <p className="mt-3 text-sm leading-relaxed text-concrete/70">
              Every credential below is current and verifiable. We carry them on
              every contract, no exceptions.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {credentials.map((c, i) => {
                const Icon = badgeIcons[i];
                return (
                  <div
                    key={c.label}
                    className="group flex flex-col gap-3 rounded-md border border-white/10 bg-charcoal/60 p-5 transition-colors hover:border-safety/50"
                  >
                    <Icon className="h-8 w-8 text-safety" strokeWidth={1.5} />
                    <div>
                      <p className="font-heading text-base font-semibold uppercase tracking-tight text-white">
                        {c.label}
                      </p>
                      <p className="text-xs font-medium uppercase tracking-wider text-concrete/55">
                        {c.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex items-center gap-3 rounded-md bg-safety/10 px-5 py-4">
              <ShieldCheck className="h-6 w-6 flex-none text-safety" />
              <p className="text-sm font-medium text-concrete/85">
                8M+ man-hours worked with zero lost-time incidents.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
