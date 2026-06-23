import { Phone } from "lucide-react";
import { Button } from "./ui/Button";
import { Reveal } from "./ui/Reveal";
import { site } from "@/lib/site";

export function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-safety">
      {/* diagonal dark slab */}
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-2/5 -skew-x-12 bg-charcoal lg:block" />
      <div className="pointer-events-none absolute inset-0 bp-grid-dark opacity-50" />

      <div className="container-x relative grid items-center gap-8 py-14 lg:grid-cols-[1.4fr_1fr] lg:py-16">
        <Reveal>
          <p className="font-heading text-sm font-semibold uppercase tracking-[0.2em] text-ink/70">
            Free, no-obligation estimate
          </p>
          <h2 className="display mt-3 text-[2.2rem] leading-[0.95] text-ink sm:text-5xl">
            Ready to build? Get a free quote today.
          </h2>
        </Reveal>

        <Reveal className="flex flex-col items-start gap-4 lg:items-end">
          <Button
            href="/#contact"
            size="lg"
            variant="outline"
            className="border-ink/40 bg-ink text-white hover:bg-ink/90 hover:text-white lg:bg-white lg:text-ink lg:hover:bg-white/90"
            withArrow
          >
            Request a Quote
          </Button>
          <a
            href={site.phoneHref}
            className="flex items-center gap-2 font-heading text-lg font-semibold text-ink"
          >
            <Phone className="h-5 w-5" />
            {site.phone}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
