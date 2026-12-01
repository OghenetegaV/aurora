import { ArrowRight, BadgeCheck, SunMedium, Wallet } from "lucide-react";
import { Reveal } from "./ui/Reveal";

export function WhyAurora() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">Why Aurora</p>
            <h2 className="font-heading mt-4 text-3xl font-bold tracking-[-0.03em] text-ink sm:text-5xl">
              Built for the clinics that need it most.
            </h2>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {/* Feature card */}
          <Reveal className="md:col-span-2">
            <div className="relative h-full overflow-hidden rounded-[2rem] bg-plum p-8 text-white sm:p-10">
              <div aria-hidden className="aurora-blob -right-10 -top-16 h-64 w-64 bg-teal-bright/30" />
              <div aria-hidden className="aurora-blob -bottom-24 left-10 h-56 w-72 bg-rose/20" />
              <div className="relative">
                <h3 className="font-heading text-2xl font-bold sm:text-3xl">One device, not three.</h3>
                <p className="mt-3 max-w-md text-white/70">
                  Aurora Cradle replaces three costly imported machines with a
                  single unit.
                </p>
                <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                  <div className="flex flex-wrap gap-2">
                    {["Incubator", "Resuscitator", "Phototherapy unit"].map((m) => (
                      <span
                        key={m}
                        className="rounded-full border border-white/20 px-4 py-2 text-sm text-white/60 line-through decoration-white/40"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                  <ArrowRight className="shrink-0 rotate-90 text-teal-bright sm:rotate-0" size={22} />
                  <span className="rounded-full bg-white px-5 py-2 text-sm font-bold text-plum">
                    Aurora Cradle
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="h-full rounded-[2rem] border border-line bg-white p-8 card-shadow">
              <span aria-hidden className="flex h-12 w-12 overflow-hidden rounded-2xl">
                <span className="flex-1 bg-[#008751]" />
                <span className="flex-1 bg-white ring-1 ring-inset ring-line" />
                <span className="flex-1 bg-[#008751]" />
              </span>
              <h3 className="font-heading mt-6 text-xl font-bold text-ink">Made in Nigeria</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">
                Built locally, so parts and repairs are close at hand.
              </p>
            </div>
          </Reveal>

          {[
            { icon: SunMedium, title: "Works off-grid", text: "Solar-ready for clinics without steady power." },
            { icon: BadgeCheck, title: "Clinically guided", text: "Designed with pediatricians and biomedical engineers." },
            { icon: Wallet, title: "Affordable", text: "A fraction of the cost of imported equipment." },
          ].map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={0.08 * (i + 1)}>
              <div className="h-full rounded-[2rem] border border-line bg-white p-8 card-shadow">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-tint text-teal">
                  <Icon size={22} strokeWidth={1.75} />
                </span>
                <h3 className="font-heading mt-6 text-xl font-bold text-ink">{title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
