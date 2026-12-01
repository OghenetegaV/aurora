/**
 * Stock photography used across the site.
 * All images are free to use under the Unsplash License
 * (https://unsplash.com/license) or the Pexels License
 * (https://www.pexels.com/license/). Attribution isn't required, but we keep
 * the source here so it's easy to credit or replace later.
 */
import type { StaticImageData } from "next/image";
import motherLaughingBaby from "@/assets/photos/mother-laughing-baby.jpg";
import motherLiftingBaby from "@/assets/photos/mother-lifting-baby.jpg";
import nurseNewbornIncubator from "@/assets/photos/nurse-newborn-incubator.jpg";
import nurseChildrenWard from "@/assets/photos/nurse-children-ward.jpg";
import familyCelebratingNewborn from "@/assets/photos/family-celebrating-newborn.jpg";
import motherNewbornClinic from "@/assets/photos/mother-newborn-clinic.jpg";
import pregnantWomanSmiling from "@/assets/photos/pregnant-woman-smiling.jpg";
import newbornHand from "@/assets/photos/newborn-hand.jpg";
import motherBabyPortrait from "@/assets/photos/mother-baby-portrait.jpg";

import cradleRender from "@/assets/aurora/cradle-render.jpg";
import pulseBeltRender from "@/assets/aurora/pulse-belt-render.jpg";
import pulseBox from "@/assets/aurora/pulse-box.jpg";
import cradleDemoDignitaries from "@/assets/aurora/cradle-demo-dignitaries.jpg";
import neoAward from "@/assets/aurora/neo-award.jpg";
import cradleResuscitationDemo from "@/assets/aurora/cradle-resuscitation-demo.jpg";
import teamCradleDemo from "@/assets/aurora/team-cradle-demo.jpg";
import cradlePhototherapy from "@/assets/aurora/cradle-phototherapy.jpg";
import pulseBeltWorn from "@/assets/aurora/pulse-belt-worn.jpg";
import careAppScreen from "@/assets/aurora/care-app-screen.png";
import teamFull from "@/assets/aurora/team-full.jpg";
import neoPitch from "@/assets/aurora/neo-pitch.jpg";

/** `focus` is a CSS object-position that keeps faces in frame when cropped. */
export type Photo = { src: StaticImageData; alt: string; source: string; focus?: string };

export const photos = {
  motherLaughingBaby: {
    src: motherLaughingBaby,
    alt: "A mother laughing as she holds her baby up on a sofa at home",
    source: "Chidi Young on Pexels — pexels.com/photo/35462998",
    focus: "50% 30%",
  },
  motherLiftingBaby: {
    src: motherLiftingBaby,
    alt: "A mother in a headscarf lifting her smiling baby",
    source: "Pexels — pexels.com/photo/31719488",
    focus: "50% 25%",
  },
  nurseNewbornIncubator: {
    src: nurseNewbornIncubator,
    alt: "A smiling nurse caring for a newborn beside incubators in a hospital nursery",
    source: "Speak Media Uganda on Pexels — pexels.com/photo/34185226",
    focus: "62% 35%",
  },
  nurseChildrenWard: {
    src: nurseChildrenWard,
    alt: "A nurse checking on a young child with his father on a hospital ward",
    source: "Speak Media Uganda on Pexels — pexels.com/photo/34185202",
    focus: "50% 35%",
  },
  familyCelebratingNewborn: {
    src: familyCelebratingNewborn,
    alt: "Women of a Nigerian family standing together, one holding a newborn",
    source: "Pexels — pexels.com/photo/33900396",
    focus: "40% 45%",
  },
  motherNewbornClinic: {
    src: motherNewbornClinic,
    alt: "A mother sitting outside a clinic, cradling her sleeping newborn",
    source: "Richard Nyoni on Unsplash — unsplash.com/photos/sgjI2jzC1wg",
    focus: "72% 62%",
  },
  pregnantWomanSmiling: {
    src: pregnantWomanSmiling,
    alt: "A smiling pregnant woman holding her bump",
    source: "Unsplash — unsplash.com/photos/qH3kUl3JUxc",
    focus: "50% 30%",
  },
  newbornHand: {
    src: newbornHand,
    alt: "A newborn's tiny hand gripping an adult's finger",
    source: "Tembinkosi Sikupela on Unsplash — unsplash.com/photos/opqGuOr1bHM",
    focus: "50% 55%",
  },
  motherBabyPortrait: {
    src: motherBabyPortrait,
    alt: "Black-and-white portrait of a mother holding her baby close",
    source: "Unsplash — unsplash.com/photos/DfNw0xXprfM",
    focus: "50% 35%",
  },
  // ---- Aurora Birth's own photography and product renders ----
  cradleRender: {
    src: cradleRender,
    alt: "Aurora Cradle: a newborn care unit with a clear hood, touchscreen and overhead phototherapy lamp",
    source: "Aurora Birth",
  },
  pulseBeltRender: {
    src: pulseBeltRender,
    alt: "Aurora Pulse: a soft purple wearable belt with a white sensor unit",
    source: "Aurora Birth",
  },
  pulseBox: {
    src: pulseBox,
    alt: "Aurora Pulse in its packaging, held up by smiling women",
    source: "Aurora Birth",
    focus: "50% 45%",
  },
  cradleDemoDignitaries: {
    src: cradleDemoDignitaries,
    alt: "An Aurora Birth engineer demonstrating Aurora Cradle's phototherapy light to guests and press",
    source: "Aurora Birth",
    focus: "45% 40%",
  },
  neoAward: {
    src: neoAward,
    alt: "The Aurora Birth team on stage at the Nigerian Engineering Olympiad holding their trophy and award cheques",
    source: "Aurora Birth",
    focus: "50% 45%",
  },
  cradleResuscitationDemo: {
    src: cradleResuscitationDemo,
    alt: "Hands adjusting resuscitation equipment on a training manikin inside Aurora Cradle",
    source: "Aurora Birth",
    focus: "60% 60%",
  },
  teamCradleDemo: {
    src: teamCradleDemo,
    alt: "Aurora Birth team members demonstrating Aurora Cradle at an exhibition",
    source: "Aurora Birth",
    focus: "50% 40%",
  },
  cradlePhototherapy: {
    src: cradlePhototherapy,
    alt: "Aurora Cradle glowing blue in phototherapy mode, its touchscreen showing resuscitation, incubation and phototherapy modes",
    source: "Aurora Birth",
    focus: "50% 45%",
  },
  pulseBeltWorn: {
    src: pulseBeltWorn,
    alt: "Aurora Pulse belt worn around a pregnant belly",
    source: "Aurora Birth",
  },
  neoPitch: {
    src: neoPitch,
    alt: "An Aurora Birth co-founder pitching Aurora Cradle on stage at the Nigerian Engineering Olympiad",
    source: "Aurora Birth",
  },
  teamFull: {
    src: teamFull,
    alt: "The full Aurora Birth team holding their Nigerian Engineering Olympiad trophy and award cheques",
    source: "Aurora Birth",
  },
  careAppScreen: {
    src: careAppScreen,
    alt: "Aurora Care app home screen showing a live fetal heart rate of 146.5 BPM in the normal range",
    source: "Aurora Birth",
    focus: "50% 0%",
  },
} satisfies Record<string, Photo>;
