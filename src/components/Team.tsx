import Image, { type StaticImageData } from "next/image";
import { photos } from "@/content/photos";
import { Reveal } from "./ui/Reveal";
import obioraAnastecia from "@/assets/team/obiora-anastecia.jpg";
import mosesTijesuni from "@/assets/team/moses-tijesuni.jpg";
import omonighoVictoria from "@/assets/team/omonigho-victoria.jpg";
import nssienDavid from "@/assets/team/nssien-david.jpg";
import dareMarvellous from "@/assets/team/dare-marvellous.jpg";
import oluwakemiTongo from "@/assets/team/oluwakemi-tongo.jpg";
import gbolahanBankole from "@/assets/team/gbolahan-bankole.jpg";
import drLabiran from "@/assets/team/dr-labiran.jpg";
import emmanuelEyigbe from "@/assets/team/emmanuel-eyigbe.jpg";

type Person = { name: string; role: string; photo?: StaticImageData };

const team: Person[] = [
  { name: "Obiora Anastecia", role: "Chief Executive Officer", photo: obioraAnastecia },
  { name: "Moses Tijesuni", role: "Chief Technology Officer", photo: mosesTijesuni },
  { name: "Omonigho Victoria", role: "Chief Operating Officer", photo: omonighoVictoria },
  { name: "Nssien David", role: "Chief Product Officer", photo: nssienDavid },
  { name: "Dare Marvellous", role: "Chief Financial Officer", photo: dareMarvellous },
];

const advisors: Person[] = [
  { name: "Prof. Oluwakemi Tongo", role: "Pediatrician, UCH", photo: oluwakemiTongo },
  { name: "Engr. Gbolahan Bankole", role: "Biomedical Engineer, UCH", photo: gbolahanBankole },
  { name: "Dr. Labiran", role: "Advisor", photo: drLabiran },
  { name: "Dr. Emmanuel Eyigbe", role: "General Practitioner", photo: emmanuelEyigbe },
];

function initials(name: string) {
  return name
    .replace(/^(Prof|Dr|Engr)\.?\s+/i, "")
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");
}

export function Team() {
  return (
    <section id="team" className="border-t border-line bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">Our team</p>
            <h2 className="font-heading mt-4 text-3xl font-bold tracking-[-0.03em] text-ink sm:text-5xl">
              Engineers and clinicians, side by side.
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-soft">
              Five young engineers designing alongside the nurses and doctors
              who care for mothers and babies every day.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <figure className="relative isolate mx-auto w-full max-w-[380px]">
              <div aria-hidden className="absolute -inset-3 -z-10 rotate-[-2deg] rounded-[2rem] bg-plum-tint" />
              <div className="relative overflow-hidden rounded-[1.75rem] ring-4 ring-white float-shadow">
                <Image
                  src={photos.teamFull.src}
                  alt={photos.teamFull.alt}
                  placeholder="blur"
                  sizes="380px"
                  className="block h-auto w-full"
                />
              </div>
              <figcaption className="absolute -bottom-4 right-5 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-ink float-shadow">
                <span className="h-2 w-2 rounded-full bg-[#f6c453]" />
                The Aurora Birth team
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <ul className="mt-16 flex flex-wrap justify-center gap-4">
            {team.map((m) => (
              <li
                key={m.name}
                className="group w-[calc(50%-0.5rem)] overflow-hidden rounded-[1.75rem] border border-line bg-canvas transition-all sm:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-4rem)/5)] duration-300 hover:-translate-y-1 hover:bg-white hover:card-shadow"
              >
                <div className="relative aspect-square overflow-hidden bg-sand">
                  {m.photo && (
                    <Image
                      src={m.photo}
                      alt={`Portrait of ${m.name}`}
                      fill
                      placeholder="blur"
                      sizes="(min-width: 1024px) 210px, (min-width: 640px) 33vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  )}
                </div>
                <div className="p-4 text-center sm:p-5">
                  <p className="font-semibold leading-tight text-ink">{m.name}</p>
                  <p className="mt-1 text-[13px] leading-snug text-ink-mute">{m.role}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-10 rounded-[2rem] bg-sand p-6 sm:p-8">
            <p className="text-center text-xs font-semibold uppercase tracking-[0.16em] text-ink-mute">
              Advised by
            </p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {advisors.map((a) => (
                <li key={a.name} className="flex items-center gap-4 rounded-2xl bg-white p-4 card-shadow">
                  {a.photo ? (
                    <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full ring-2 ring-plum-tint">
                      <Image src={a.photo} alt={`Portrait of ${a.name}`} fill placeholder="blur" sizes="64px" className="object-cover" />
                    </span>
                  ) : (
                    <span
                      aria-hidden
                      className="font-heading flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-plum to-plum-mid text-lg font-bold text-white"
                    >
                      {initials(a.name)}
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="font-semibold leading-tight text-ink">{a.name}</p>
                    <p className="mt-1 text-sm leading-snug text-ink-mute">{a.role}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
