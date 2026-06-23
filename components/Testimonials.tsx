import { Star, Quote } from "lucide-react";
import { testimonials, clientLogos } from "@/lib/testimonials";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";

export function Testimonials() {
  return (
    <section className="bg-concrete py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          align="center"
          title="Trusted by developers and institutions who build with Vertex."
        />

        {/* Client logos */}
        <Reveal className="mt-12">
          <div className="grid grid-cols-2 items-center gap-x-6 gap-y-7 border-y border-charcoal/10 py-8 sm:grid-cols-3 lg:grid-cols-6">
            {clientLogos.map((logo) => (
              <div
                key={logo}
                className="text-center font-heading text-base font-semibold uppercase tracking-[0.12em] text-steel/70 transition-colors hover:text-charcoal sm:text-lg"
              >
                {logo}
              </div>
            ))}
          </div>
        </Reveal>

        {/* Testimonial cards */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal
              key={t.name}
              delay={i * 90}
              className="flex h-full flex-col rounded-lg bg-white p-7 shadow-[var(--shadow-card)]"
            >
              <div className="flex items-center justify-between">
                <Quote className="h-9 w-9 text-safety/30" fill="currentColor" />
                <div className="flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, s) => (
                    <Star
                      key={s}
                      className="h-4 w-4 text-safety"
                      fill="currentColor"
                    />
                  ))}
                </div>
              </div>
              <p className="mt-5 flex-1 text-[0.98rem] leading-relaxed text-charcoal/90">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-6 border-t border-concrete-200 pt-5">
                <p className="font-heading text-base font-semibold uppercase tracking-tight text-charcoal">
                  {t.name}
                </p>
                <p className="text-sm text-steel">
                  {t.role}, {t.company}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
