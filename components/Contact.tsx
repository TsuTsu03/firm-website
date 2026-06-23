"use client";

import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  CheckCircle2,
  Loader2,
  Map,
} from "lucide-react";
import { site } from "@/lib/site";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";

const projectTypes = [
  "Residential",
  "Commercial",
  "Industrial",
  "Design-Build",
  "Renovation & Retrofit",
  "MEP Works",
];

const budgets = [
  "Under ₱10M",
  "₱10M – ₱50M",
  "₱50M – ₱200M",
  "₱200M – ₱1B",
  "Over ₱1B",
];

const fieldCls =
  "w-full rounded-md border border-charcoal/15 bg-white px-4 py-3 text-[0.95rem] text-charcoal outline-none transition-colors placeholder:text-steel focus:border-safety focus:ring-2 focus:ring-safety/30";
const labelCls =
  "mb-1.5 block font-heading text-xs font-semibold uppercase tracking-[0.12em] text-charcoal/70";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    } catch {
      /* demo: succeed regardless */
    }
    setTimeout(() => setStatus("done"), 700);
  }

  return (
    <section id="contact" className="bg-white py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          title="Request a quote — tell us about your project."
          intro="Send us the basics and a Vertex project lead will respond within one business day with next steps and a ballpark estimate."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
          {/* Form */}
          <Reveal>
            {status === "done" ? (
              <div className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-lg border border-concrete-200 bg-concrete/40 p-10 text-center">
                <CheckCircle2 className="h-16 w-16 text-safety" />
                <h3 className="mt-5 font-heading text-2xl font-semibold uppercase tracking-tight text-charcoal">
                  Quote request received
                </h3>
                <p className="mt-3 max-w-md text-steel">
                  Salamat! Your request is in. A Vertex project lead will reach
                  out within one business day. For urgent inquiries, call{" "}
                  <a
                    href={site.phoneHref}
                    className="font-semibold text-safety-700"
                  >
                    {site.phone}
                  </a>
                  .
                </p>
              </div>
            ) : (
              <form
                onSubmit={onSubmit}
                className="rounded-lg border border-concrete-200 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className={labelCls} htmlFor="name">
                      Full name *
                    </label>
                    <input id="name" name="name" required className={fieldCls} placeholder="Juan dela Cruz" />
                  </div>
                  <div>
                    <label className={labelCls} htmlFor="company">
                      Company
                    </label>
                    <input id="company" name="company" className={fieldCls} placeholder="Company / Organization" />
                  </div>
                  <div>
                    <label className={labelCls} htmlFor="email">
                      Email *
                    </label>
                    <input id="email" name="email" type="email" required className={fieldCls} placeholder="you@company.ph" />
                  </div>
                  <div>
                    <label className={labelCls} htmlFor="phone">
                      Phone *
                    </label>
                    <input id="phone" name="phone" required className={fieldCls} placeholder="+63 9XX XXX XXXX" />
                  </div>
                  <div>
                    <label className={labelCls} htmlFor="type">
                      Project type *
                    </label>
                    <select id="type" name="type" required defaultValue="" className={fieldCls}>
                      <option value="" disabled>
                        Select type
                      </option>
                      {projectTypes.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={labelCls} htmlFor="budget">
                      Estimated budget (₱)
                    </label>
                    <select id="budget" name="budget" defaultValue="" className={fieldCls}>
                      <option value="" disabled>
                        Select range
                      </option>
                      {budgets.map((b) => (
                        <option key={b}>{b}</option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelCls} htmlFor="location">
                      Project location
                    </label>
                    <input id="location" name="location" className={fieldCls} placeholder="City / Municipality, Province" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelCls} htmlFor="message">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      className={`${fieldCls} resize-none`}
                      placeholder="Briefly describe your project, scope, and target timeline."
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-safety px-7 py-4 font-heading text-[0.95rem] font-semibold uppercase tracking-wider text-ink shadow-[0_10px_24px_-10px_rgba(242,160,61,0.8)] transition-[transform,background-color] duration-200 ease-out hover:bg-safety-600 active:scale-[0.97] disabled:opacity-70 sm:w-auto"
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Sending…
                    </>
                  ) : (
                    "Submit Quote Request"
                  )}
                </button>
                <p className="mt-3 text-xs text-steel">
                  By submitting, you agree to be contacted about your inquiry.
                  We never share your details.
                </p>
              </form>
            )}
          </Reveal>

          {/* Contact info */}
          <Reveal delay={120} className="flex flex-col gap-6">
            <div className="rounded-lg bg-charcoal p-7 text-white">
              <h3 className="font-heading text-xl font-semibold uppercase tracking-tight">
                Head Office
              </h3>
              <ul className="mt-5 space-y-4 text-[0.95rem] text-concrete/80">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 flex-none text-safety" />
                  <span>
                    {site.address.line1}
                    <br />
                    {site.address.line2}
                    <br />
                    {site.address.city}
                  </span>
                </li>
                <li className="flex gap-3">
                  <Phone className="mt-0.5 h-5 w-5 flex-none text-safety" />
                  <a href={site.phoneHref} className="hover:text-safety">
                    {site.phone} · {site.mobile}
                  </a>
                </li>
                <li className="flex gap-3">
                  <Mail className="mt-0.5 h-5 w-5 flex-none text-safety" />
                  <a href={site.emailHref} className="hover:text-safety">
                    {site.email}
                  </a>
                </li>
                <li className="flex gap-3">
                  <Facebook className="mt-0.5 h-5 w-5 flex-none text-safety" />
                  <a href={site.facebook} target="_blank" rel="noreferrer" className="hover:text-safety">
                    facebook.com/vertexbuilders.ph
                  </a>
                </li>
              </ul>
            </div>

            {/* Map placeholder */}
            <div
              className="relative grid min-h-[180px] flex-1 place-items-center overflow-hidden rounded-lg border border-concrete-200 bg-concrete bp-grid-dark"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, rgba(27,42,65,0.06), rgba(27,42,65,0.02))",
              }}
            >
              <div className="flex flex-col items-center text-center text-steel">
                <Map className="h-9 w-9 text-safety" />
                <p className="mt-2 font-heading text-sm font-semibold uppercase tracking-wide text-charcoal">
                  BGC, Taguig City
                </p>
                <p className="text-xs">Interactive map embed</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
