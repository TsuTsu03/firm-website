import { ShieldCheck, Clock, Award } from "lucide-react";
import { Button } from "./ui/Button";
import { site } from "@/lib/site";

const heroImg =
  "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2000&q=75";

const trustRow = [
  { icon: Award, label: "PCAB Licensed AAA" },
  { icon: ShieldCheck, label: "ISO 9001:2015" },
  { icon: Clock, label: "On-time, every time" },
];

export function Hero() {
  return (
    <section
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-charcoal"
      style={{
        backgroundImage: `linear-gradient(105deg, rgba(15,20,24,0.92) 0%, rgba(20,27,33,0.78) 38%, rgba(27,42,65,0.45) 100%), url('${heroImg}')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* blueprint grid + diagonal accent */}
      <div className="pointer-events-none absolute inset-0 bp-grid opacity-60" />
      <div className="pointer-events-none absolute -right-24 top-0 hidden h-full w-1/3 -skew-x-12 bg-safety/10 lg:block" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-safety via-safety/40 to-transparent" />

      <div className="container-x relative z-10 w-full pb-20 pt-32 sm:pb-24">
        <div className="max-w-3xl">
          <span className="eyebrow eyebrow--light">
            General Contractor · Est. {site.founded}
          </span>

          <h1 className="display mt-6 text-[2.75rem] leading-[0.92] text-white sm:text-6xl lg:text-[5rem]">
            Building the Philippines&apos;{" "}
            <span className="text-safety">landmarks</span> since {site.founded}.
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-concrete/85 sm:text-xl">
            A PCAB Licensed AAA general contractor delivering residential,
            commercial, and industrial projects nationwide — engineered for
            quality, built around safety, and turned over on time.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href="/#contact" size="lg" withArrow>
              Request a Quote
            </Button>
            <Button href="/projects" size="lg" variant="outline-dark">
              View Our Projects
            </Button>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/15 pt-6">
            {trustRow.map((t) => (
              <div
                key={t.label}
                className="flex items-center gap-2 text-sm font-medium text-white/80"
              >
                <t.icon className="h-4 w-4 text-safety" />
                {t.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
