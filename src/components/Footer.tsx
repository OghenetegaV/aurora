import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { AuroraLogoFull } from "./AuroraLogo";

const columns = [
  {
    title: "Products",
    links: [
      { label: "Aurora Pulse", href: "/#products" },
      { label: "Aurora Cradle", href: "/#products" },
      { label: "ANROBS & MNROBS", href: "/#products" },
      { label: "Aurora Care app", href: "/#products" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Community stories", href: "/community" },
      { label: "How it works", href: "/#how-it-works" },
      { label: "Our team", href: "/#team" },
      { label: "Contact", href: "/#contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Link href="/" className="inline-block" aria-label="Aurora Birth home">
            <AuroraLogoFull className="h-20 w-auto" />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-soft">
            Smart maternal and newborn care, designed and made in Nigeria.
          </p>
          <p className="font-heading mt-6 text-sm font-bold text-plum">Every breath counts.</p>
        </div>

        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <p className="text-sm font-semibold text-ink">{col.title}</p>
            <ul className="mt-4 space-y-3">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-sm text-ink-soft transition-colors hover:text-plum">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div>
          <p className="text-sm font-semibold text-ink">Get in touch</p>
          <ul className="mt-4 space-y-3 text-sm text-ink-soft">
            <li>
              <a href="mailto:contact@aurorabirth.com" className="flex items-center gap-2.5 hover:text-plum">
                <Mail size={15} className="text-ink-mute" /> contact@aurorabirth.com
              </a>
            </li>
            <li>
              <a href="tel:+2347037403815" className="flex items-center gap-2.5 hover:text-plum">
                <Phone size={15} className="text-ink-mute" /> 0703 740 3815
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <MapPin size={15} className="text-ink-mute" /> University of Ibadan, Nigeria
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-6 text-xs text-ink-mute sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Aurora Birth. All rights reserved.</p>
          <p>An Aurora Bionics company</p>
        </div>
      </div>
    </footer>
  );
}
