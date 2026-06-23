"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "./ui/Button";
import { navLinks, site } from "@/lib/site";

function Logo({ light }: { light: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label="Vertex Builders home">
      <span className="grid h-9 w-9 place-items-center bg-safety text-ink">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
          <path d="M12 3L21 19H3L12 3Z" fill="currentColor" />
          <path d="M12 9.5L16 17H8L12 9.5Z" fill="#1F2933" />
        </svg>
      </span>
      <span
        className={`font-heading text-xl font-bold uppercase leading-none tracking-tight ${
          light ? "text-white" : "text-charcoal"
        }`}
      >
        Vertex<span className="text-safety">.</span>
        <span className="block text-[0.6rem] font-medium tracking-[0.28em] text-steel">
          BUILDERS
        </span>
      </span>
    </Link>
  );
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? "bg-white/95 shadow-[var(--shadow-nav)] backdrop-blur"
          : "bg-transparent"
      }`}
    >
      <div className="container-x flex h-[72px] items-center justify-between">
        <Logo light={!solid} />

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`font-heading text-[0.82rem] font-medium uppercase tracking-[0.14em] transition-colors hover:text-safety-700 ${
                solid ? "text-charcoal" : "text-white/90"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={site.phoneHref}
            className={`flex items-center gap-2 font-heading text-sm font-medium tracking-wide transition-colors ${
              solid ? "text-charcoal hover:text-safety-700" : "text-white"
            }`}
          >
            <Phone className="h-4 w-4 text-safety" />
            {site.phone}
          </a>
          <Button href="/#contact" size="md">
            Request a Quote
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className={`grid h-11 w-11 place-items-center lg:hidden ${
            solid ? "text-charcoal" : "text-white"
          }`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={`overflow-hidden border-t border-charcoal/10 bg-white transition-[max-height] duration-300 lg:hidden ${
          open ? "max-h-[420px]" : "max-h-0"
        }`}
      >
        <nav className="container-x flex flex-col py-4">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="border-b border-charcoal/5 py-3.5 font-heading text-base font-medium uppercase tracking-wide text-charcoal"
            >
              {l.label}
            </Link>
          ))}
          <a
            href={site.phoneHref}
            className="flex items-center gap-2 py-3.5 font-heading text-base font-medium text-charcoal"
          >
            <Phone className="h-4 w-4 text-safety" />
            {site.phone}
          </a>
          <Button href="/#contact" size="lg" className="mt-3 w-full" withArrow>
            Request a Quote
          </Button>
        </nav>
      </div>
    </header>
  );
}
