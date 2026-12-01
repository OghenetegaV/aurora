import { photos } from "./photos";

export type PhotoKey = keyof typeof photos;

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "callout"; title: string; text: string }
  | { type: "image"; photo: PhotoKey; caption: string };

export type Category = "Community" | "Pregnancy" | "Newborn care" | "Inside Aurora";

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: Category;
  date: string; // ISO
  readMinutes: number;
  author: string;
  image: PhotoKey;
  /** Health-information posts show a "talk to your provider" note. */
  medical?: boolean;
  body: Block[];
};

const TEAM = "The Aurora Birth Team";

export const posts: Post[] = [
  {
    slug: "why-we-built-aurora-cradle",
    title: "Why we built Aurora Cradle: one device, three lifesaving jobs",
    excerpt:
      "The story behind our newborn care unit, and why we believe every clinic deserves warmth, light and breath under one roof.",
    category: "Inside Aurora",
    date: "2026-12-01",
    readMinutes: 5,
    author: TEAM,
    image: "cradleDemoDignitaries",
    body: [
      {
        type: "p",
        text: "The first minutes and days of a baby's life are some of the most delicate. Many newborns need a little extra help: warmth to hold their temperature, light to clear jaundice, or support to take their first breaths. In well-equipped hospitals, that help comes from three separate machines. In many of the clinics we visited, it came from none.",
      },
      {
        type: "p",
        text: "That gap is where Aurora Cradle began.",
      },
      { type: "h2", text: "Three machines, one problem" },
      {
        type: "p",
        text: "An incubator, a phototherapy unit and a resuscitation setup each do an important job. But buying all three is expensive, they take up space that small wards don't have, and when one breaks down, spare parts often have to be shipped from abroad. We kept hearing the same thing from nurses and doctors: the equipment exists, it just isn't within reach.",
      },
      { type: "h2", text: "What Aurora Cradle does" },
      {
        type: "list",
        items: [
          "Incubation: keeps babies, especially small and premature ones, at a safe, steady temperature.",
          "Phototherapy: gentle blue light that helps a baby's body break down the bilirubin that causes jaundice.",
          "Resuscitation support: ready for the moments when a newborn needs help to start breathing.",
        ],
      },
      {
        type: "p",
        text: "Bringing these together means one footprint, one set of controls for staff to learn, and one device to maintain.",
      },
      {
        type: "image",
        photo: "cradlePhototherapy",
        caption: "Aurora Cradle in phototherapy mode. Staff choose resuscitation, incubation or phototherapy from one touchscreen.",
      },
      { type: "h2", text: "Designed with the people who use it" },
      {
        type: "p",
        text: "We are engineers, but we didn't design Cradle alone. Pediatricians and biomedical engineers have shaped how it works, from the way the controls are laid out to how quickly it can be cleaned between babies. Every decision comes back to one question: will this make a nurse's job easier at 3am on a busy ward?",
      },
      {
        type: "quote",
        text: "Good equipment only saves lives if it can be bought, powered and kept running.",
      },
      { type: "h2", text: "Made here, for here" },
      {
        type: "p",
        text: "Aurora Cradle is designed and manufactured in Nigeria. That keeps costs down, keeps repairs close to home, and lets us build for real conditions, including unreliable power.",
      },
      {
        type: "image",
        photo: "teamCradleDemo",
        caption: "Our team demonstrating Aurora Cradle.",
      },
      {
        type: "p",
        text: "We'll be sharing more about Cradle as it grows. If you work in a hospital or clinic and want to learn more, we'd love to hear from you. And if a newborn unit made a difference in your family's story, we'd be honoured if you shared it with our community.",
      },
    ],
  },
  {
    slug: "keeping-your-newborn-warm",
    title: "Keeping your newborn warm: simple steps that make a big difference",
    excerpt:
      "Newborns lose heat quickly. Here's how families and carers can keep little ones cosy and safe in the first days.",
    category: "Newborn care",
    date: "2026-11-24",
    readMinutes: 4,
    author: TEAM,
    image: "newbornHand",
    medical: true,
    body: [
      {
        type: "p",
        text: "Even in a warm country, newborn babies can get cold surprisingly fast. They're small, their skin is thin, and they can't yet control their body temperature the way we can. Keeping a baby warm is one of the simplest and most powerful things anyone can do for them.",
      },
      { type: "h2", text: "Right after birth" },
      {
        type: "list",
        items: [
          "Dry the baby straight away with a clean, warm cloth, then replace any wet cloths.",
          "Place the baby skin-to-skin on mum's chest and cover them both with a warm wrap.",
          "Cover the baby's head. A lot of heat escapes from there.",
          "Start breastfeeding early. It comforts baby and helps keep them warm.",
        ],
      },
      { type: "h2", text: "Wait before the first bath" },
      {
        type: "p",
        text: "It can be tempting to bathe a baby soon after birth, but health experts recommend waiting at least 24 hours. Bathing too early can cause a baby to lose heat. When you do bathe them, use warm water, keep it quick, and dry and dress them right away.",
      },
      { type: "h2", text: "At home" },
      {
        type: "list",
        items: [
          "Keep the room comfortably warm and away from draughts and fans blowing directly on baby.",
          "Dress your baby in one more layer than you're wearing.",
          "Keep plenty of skin-to-skin time. Dads and other family members can do it too.",
          "Avoid overheating as well: no heavy piles of blankets, and keep baby's face uncovered.",
        ],
      },
      {
        type: "callout",
        title: "Small or early babies",
        text: "Babies born early or small need extra warmth. Kangaroo care, where baby is held skin-to-skin on a parent's chest for long periods, is recommended by the World Health Organization and can be life-saving. Ask your nurse or midwife to show you how.",
      },
      { type: "h2", text: "When to get help" },
      {
        type: "p",
        text: "Feel your baby's chest or back. If they feel cold, or if your baby is unusually sleepy, floppy, not feeding well, or has a fever, take them to a health facility straight away. You know your baby best. Never feel silly for asking.",
      },
    ],
  },
  {
    slug: "pregnancy-warning-signs",
    title: "Pregnancy warning signs you should never ignore",
    excerpt:
      "Most pregnancies go smoothly, but knowing these signs can help you act fast if something isn't right.",
    category: "Pregnancy",
    date: "2026-11-17",
    readMinutes: 5,
    author: TEAM,
    image: "motherNewbornClinic",
    medical: true,
    body: [
      {
        type: "p",
        text: "Pregnancy is a time of big changes, and lots of new feelings are completely normal. But some signs mean you need care quickly. Knowing them, and making sure the people around you know them too, can protect you and your baby.",
      },
      {
        type: "callout",
        title: "If you notice any of these, go to a health facility straight away",
        text: "Don't wait to see if it passes, and don't wait for your next appointment.",
      },
      { type: "h2", text: "Signs that need urgent care" },
      {
        type: "list",
        items: [
          "Bleeding from the vagina, at any stage of pregnancy.",
          "A severe headache that won't go away, blurred vision, or seeing spots or flashing lights.",
          "Sudden swelling of your face, hands or feet.",
          "Fits or convulsions.",
          "Fever, or feeling very weak and unwell.",
          "Severe pain in your belly.",
          "Fluid leaking from the vagina before labour has started.",
          "Your baby moving less than usual, or not moving at all.",
          "Difficulty breathing.",
        ],
      },
      {
        type: "p",
        text: "Some of these, like headaches, swelling and blurred vision together, can be signs of pre-eclampsia, a condition involving high blood pressure that needs medical care. That's why regular antenatal check-ups, where your blood pressure is measured, matter so much.",
      },
      { type: "h2", text: "Make a plan before you need it" },
      {
        type: "p",
        text: "Emergencies are easier to handle when you've thought ahead. Talk with your partner or family and agree on:",
      },
      {
        type: "list",
        items: [
          "Which health facility you'll go to, and how long it takes to get there.",
          "How you'll travel, day or night.",
          "Who will come with you, and who will look after other children.",
          "Some money set aside for transport and care.",
        ],
      },
      {
        type: "quote",
        text: "Trust your instincts. If something feels wrong, it's always okay to get checked.",
      },
      {
        type: "p",
        text: "We built Aurora Care, our companion app, with moments like these in mind, so families can find the nearest facility quickly when every minute counts.",
      },
    ],
  },
  {
    slug: "getting-to-know-your-babys-movements",
    title: "Getting to know your baby's movements",
    excerpt:
      "Those kicks, rolls and flutters are your baby's way of saying hello. Here's what to expect and when to call for help.",
    category: "Pregnancy",
    date: "2026-11-10",
    readMinutes: 4,
    author: TEAM,
    image: "pregnantWomanSmiling",
    medical: true,
    body: [
      {
        type: "p",
        text: "Feeling your baby move for the first time is a moment many parents never forget. Over the weeks, those first gentle flutters grow into kicks, rolls and stretches. Your baby's movements are also one of the best signs that they are well.",
      },
      { type: "h2", text: "When will I feel my baby move?" },
      {
        type: "p",
        text: "Most people start to feel movements between 16 and 24 weeks of pregnancy. In a first pregnancy it's often towards the later end. Early movements can feel like bubbles, a flutter or a gentle tap.",
      },
      { type: "h2", text: "Learn your baby's pattern" },
      {
        type: "p",
        text: "There's no 'right' number of kicks. What matters is getting to know what's normal for your baby. Many babies have busy times of day, often in the evening or when you're lying down, and they also have sleep periods when they're quieter.",
      },
      {
        type: "p",
        text: "Movements usually increase until around 32 weeks and then stay about the same until birth. It's a myth that babies move less towards the end of pregnancy. The movements may feel different as space gets tighter, but they shouldn't slow down.",
      },
      {
        type: "callout",
        title: "If your baby is moving less, or the pattern changes",
        text: "Contact your midwife or go to your health facility straight away. Don't wait until the next day, and don't rely on home heartbeat monitors to reassure yourself.",
      },
      { type: "h2", text: "Myths to let go of" },
      {
        type: "list",
        items: [
          "\"Babies move less near the end.\" They don't. Reduced movement always needs checking.",
          "\"A cold drink will get baby moving.\" If you're worried, get checked rather than trying tricks.",
          "\"I don't want to waste the nurses' time.\" You never are. Checking is what they're there for.",
        ],
      },
      {
        type: "p",
        text: "Our wearable, Aurora Pulse, is designed to help clinics keep a continuous eye on baby's heartbeat during pregnancy and labour.",
      },
      {
        type: "image",
        photo: "pulseBeltRender",
        caption: "Aurora Pulse, our soft wearable monitor for pregnancy and labour.",
      },
      {
        type: "p",
        text: "But nothing replaces your own knowledge of your baby. You are their first and most important monitor.",
      },
    ],
  },
  {
    slug: "welcome-to-the-aurora-birth-community",
    title: "Welcome to the Aurora Birth community",
    excerpt:
      "A warm hello from our team, and an invitation to share your stories, ask questions and support one another.",
    category: "Community",
    date: "2026-11-03",
    readMinutes: 3,
    author: TEAM,
    image: "familyCelebratingNewborn",
    body: [
      {
        type: "p",
        text: "Hello, and welcome! We're so glad you're here.",
      },
      {
        type: "p",
        text: "Aurora Birth started with a simple belief: every mother and every baby deserves a safe start. We're a team of engineers working alongside doctors and nurses to build affordable devices that protect mothers and newborns, designed and made right here in Nigeria.",
      },
      {
        type: "p",
        text: "But safer births aren't just about technology. They're about people: mums and dads, grandmothers and aunties, midwives and doctors, and the friends who show up with food and a listening ear. That's why we created this space.",
      },
      { type: "h2", text: "What you'll find here" },
      {
        type: "list",
        items: [
          "Helpful, easy-to-read guides on pregnancy, birth and newborn care.",
          "News and behind-the-scenes stories from our team.",
          "Real stories from families and health workers, shared in their own words.",
        ],
      },
      { type: "h2", text: "Your story matters" },
      {
        type: "p",
        text: "Every birth has a story: joyful, frightening, funny, heartbreaking, or all of these at once. Sharing yours could be exactly what another family needs to read today. Head to our community page to share your experience, or leave a comment on any article to join the conversation.",
      },
      {
        type: "callout",
        title: "Our community promise",
        text: "Be kind. Listen without judging. Respect each other's privacy. And remember that stories and comments here are not a substitute for medical advice. If you're worried about your health or your baby's, please speak to a health professional.",
      },
      {
        type: "p",
        text: "Thank you for being part of this. We can't wait to hear from you.",
      },
    ],
  },
];

export const categories: Category[] = ["Community", "Pregnancy", "Newborn care", "Inside Aurora"];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function getSortedPosts() {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date));
}

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Africa/Lagos",
  }).format(new Date(iso));
}
