import { ArrowUpRight, Phone } from "lucide-react";
import { Reveal } from "./ui/Reveal";

export function CTA() {
  return (
    <section id="contact" className="px-4 py-20 sm:py-28">
      <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-plum-deep px-6 py-20 text-center text-white sm:px-14 sm:py-28">
        <div aria-hidden>
          <div className="aurora-blob animate-drift -left-16 top-0 h-80 w-80 bg-plum-mid/60" />
          <div className="aurora-blob animate-drift -right-10 bottom-0 h-80 w-80 bg-teal-bright/30 [animation-delay:-8s]" />
          <div className="aurora-blob left-1/2 top-1/2 h-64 w-96 -translate-x-1/2 -translate-y-1/2 bg-rose/15" />
          <div className="dot-grid absolute inset-0 opacity-40 invert" />
        </div>

        <div className="relative">
          <h2 className="font-heading mx-auto max-w-2xl text-4xl font-bold tracking-[-0.03em] sm:text-6xl">
            Let&apos;s make every birth safer.
          </h2>
          <p className="mx-auto mt-5 max-w-md text-lg text-white/65">
            Hospitals, clinics and partners, we&apos;d love to hear from you.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="mailto:contact@aurorabirth.com"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold text-plum transition-all hover:-translate-y-0.5 hover:bg-teal-tint sm:w-auto"
            >
              contact@aurorabirth.com
              <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href="tel:+2347037403815"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto"
            >
              <Phone size={16} /> 0703 740 3815
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
