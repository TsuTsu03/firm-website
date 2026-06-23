import { stats } from "@/lib/site";
import { Counter } from "./ui/Counter";
import { Reveal } from "./ui/Reveal";

export function StatsBand() {
  return (
    <section className="relative z-20 bg-navy">
      <div className="pointer-events-none absolute inset-0 bp-grid opacity-40" />
      <div className="container-x relative grid grid-cols-2 divide-white/10 lg:grid-cols-4 lg:divide-x">
        {stats.map((s, i) => (
          <Reveal
            key={s.label}
            delay={i * 90}
            className="flex flex-col items-center px-4 py-9 text-center lg:py-12"
          >
            <span className="display text-4xl text-safety sm:text-5xl lg:text-[3.4rem]">
              {s.isText ? (
                s.prefix
              ) : (
                <Counter
                  value={s.value}
                  decimals={s.decimals ?? 0}
                  suffix={s.suffix ?? ""}
                />
              )}
            </span>
            <span className="mt-2 max-w-[12rem] text-xs font-medium uppercase tracking-[0.16em] text-concrete/70 sm:text-sm">
              {s.label}
            </span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
