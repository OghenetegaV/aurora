import Image, { type StaticImageData } from "next/image";
import uiLogo from "@/assets/logos/university-of-ibadan-light.png";
import uchSeal from "@/assets/logos/uch-seal.png";
import oyoMesiLogo from "@/assets/logos/oyo-mesi-hospital.png";
import ncdmbLogo from "@/assets/logos/ncdmb.png";
import nseLogo from "@/assets/logos/nse.png";
import renaissanceLogo from "@/assets/logos/renaissance-africa-energy.png";
import enactusLogo from "@/assets/logos/enactus.png";
import firstEpLogo from "@/assets/logos/first-ep-light.svg";

type Logo = {
  name: string;
  src: StaticImageData;
  /** Tile background for logos designed for dark or coloured backgrounds. */
  tile?: string;
  /** Logos that fill their tile edge to edge (e.g. a logo with its own background). */
  bleed?: boolean;
  svg?: boolean;
};

// Development partners and Nigerian Engineering Olympiad partners, mixed.
const logos: Logo[] = [
  { name: "University of Ibadan", src: uiLogo },
  { name: "Nigerian Content Development & Monitoring Board", src: ncdmbLogo },
  { name: "University College Hospital, Ibadan", src: uchSeal },
  { name: "Renaissance Africa Energy Company", src: renaissanceLogo },
  { name: "The Nigerian Society of Engineers", src: nseLogo },
  { name: "Oyo Mesi Hospital", src: oyoMesiLogo },
  { name: "First E&P", src: firstEpLogo, svg: true },
  { name: "Enactus", src: enactusLogo },
];

function LogoTile({ logo, hidden }: { logo: Logo; hidden?: boolean }) {
  return (
    <li
      aria-hidden={hidden}
      title={hidden ? undefined : logo.name}
      className={`flex h-20 w-48 shrink-0 items-center justify-center overflow-hidden rounded-2xl ring-1 ring-line sm:h-24 sm:w-56 ${
        logo.tile ?? "bg-white"
      } ${logo.bleed ? "" : "px-5"}`}
    >
      <Image
        src={logo.src}
        alt={hidden ? "" : `${logo.name} logo`}
        unoptimized={logo.svg}
        sizes="224px"
        className={logo.bleed ? "h-full w-full object-contain" : "max-h-12 w-auto max-w-full object-contain sm:max-h-14"}
      />
    </li>
  );
}

export function Partners() {
  return (
    <section aria-label="Our partners" className="border-y border-line bg-white/70 py-8 sm:py-10">
      <div className="marquee marquee-fade overflow-hidden">
        {/* Two identical lists side by side; sliding by -50% makes the loop seamless. */}
        <div className="animate-marquee flex w-max gap-4 pr-4">
          <ul className="flex gap-4">
            {logos.map((l) => (
              <LogoTile key={l.name} logo={l} />
            ))}
          </ul>
          <ul className="flex gap-4" aria-hidden>
            {logos.map((l) => (
              <LogoTile key={l.name} logo={l} hidden />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
