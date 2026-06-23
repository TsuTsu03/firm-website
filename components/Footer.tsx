import Link from "next/link";
import { Facebook, Linkedin, Mail, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { services } from "@/lib/services";

const companyLinks = [
  { label: "About Us", href: "/#why" },
  { label: "Our Process", href: "/#process" },
  { label: "Credentials", href: "/#why" },
  { label: "Careers", href: "/#contact" },
  { label: "Contact", href: "/#contact" },
];

export function Footer() {
  return (
    <footer className="bg-graphite text-concrete/70">
      <div className="container-x py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center bg-safety text-ink">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
                  <path d="M12 3L21 19H3L12 3Z" fill="currentColor" />
                  <path d="M12 9.5L16 17H8L12 9.5Z" fill="#1F2933" />
                </svg>
              </span>
              <span className="font-heading text-xl font-bold uppercase tracking-tight text-white">
                Vertex<span className="text-safety">.</span> Builders
              </span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed">
              A PCAB Licensed AAA general contractor building the Philippines&apos;
              landmarks since {site.founded}. Engineered for quality, built
              around safety, delivered on time.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { Icon: Facebook, href: site.facebook },
                { Icon: Linkedin, href: "#" },
                { Icon: Mail, href: site.emailHref },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="grid h-10 w-10 place-items-center rounded-md border border-white/10 text-concrete/70 transition-colors hover:border-safety hover:bg-safety hover:text-ink"
                  aria-label="Social link"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <FooterCol
            title="Services"
            links={services.map((s) => ({ label: s.title, href: "/#services" }))}
          />

          {/* Company */}
          <FooterCol title="Company" links={companyLinks} />

          {/* Contact */}
          <div>
            <h4 className="font-heading text-sm font-semibold uppercase tracking-[0.16em] text-white">
              Get in touch
            </h4>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                {site.address.line1}, {site.address.line2}
                <br />
                {site.address.city}
              </li>
              <li>
                <a href={site.phoneHref} className="flex items-center gap-2 hover:text-safety">
                  <Phone className="h-4 w-4 text-safety" /> {site.phone}
                </a>
              </li>
              <li>
                <a href={site.emailHref} className="flex items-center gap-2 hover:text-safety">
                  <Mail className="h-4 w-4 text-safety" /> {site.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-7 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            {site.pcab} · DTI/SEC Registered · ISO 9001:2015
          </p>
          <p>
            © {new Date().getFullYear()} Vertex Builders Construction Corp. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h4 className="font-heading text-sm font-semibold uppercase tracking-[0.16em] text-white">
        {title}
      </h4>
      <ul className="mt-5 space-y-3 text-sm">
        {links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} className="transition-colors hover:text-safety">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
