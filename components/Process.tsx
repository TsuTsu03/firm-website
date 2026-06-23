import { MessagesSquare, PencilRuler, HardHat, KeyRound } from "lucide-react";
import { processSteps } from "@/lib/site";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";

const icons = [MessagesSquare, PencilRuler, HardHat, KeyRound];

export function Process() {
  return (
    <section id="process" className="bg-white py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          align="center"
          eyebrow="How We Work"
          title="A disciplined path from handshake to handover."
          intro="Four clear stages with defined deliverables, sign-offs, and reporting — so you always know exactly where your project stands."
        />

        <div className="relative mt-16">
          {/* connecting line (desktop) */}
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-concrete-200 lg:block" />

          <div className="grid gap-10 lg:grid-cols-4 lg:gap-6">
            {processSteps.map((s, i) => {
              const Icon = icons[i];
              return (
                <Reveal key={s.step} delay={i * 110} className="relative">
                  <div className="flex items-center gap-4 lg:flex-col lg:items-start">
                    <span className="relative grid h-14 w-14 flex-none place-items-center rounded-full bg-charcoal text-white ring-8 ring-white">
                      <Icon className="h-6 w-6 text-safety" strokeWidth={1.6} />
                    </span>
                    <span className="font-heading text-4xl font-bold text-concrete-200 lg:absolute lg:right-2 lg:top-0">
                      {s.step}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-xl font-semibold uppercase tracking-tight text-charcoal">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-steel">
                    {s.desc}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
