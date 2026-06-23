"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Phone, ArrowRight } from "lucide-react";
import { site } from "@/lib/site";

export function MobileQuoteBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-white/10 bg-graphite/95 p-3 backdrop-blur transition-transform duration-300 lg:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <a
        href={site.phoneHref}
        className="grid h-12 w-12 flex-none place-items-center rounded-md border border-white/20 text-white"
        aria-label="Call us"
      >
        <Phone className="h-5 w-5 text-safety" />
      </a>
      <Link
        href="/#contact"
        className="flex flex-1 items-center justify-center gap-2 rounded-md bg-safety font-heading text-sm font-semibold uppercase tracking-wider text-ink"
      >
        Request a Quote
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
