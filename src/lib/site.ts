/**
 * Site copy and facts. Edit this file when a role, project, or "now" note changes.
 * Only things already true about Tomas live here.
 */

export const site = {
  name: "Tomas Leriche",
  role: "Senior software engineer",
  location: "Santa Monica, California",
  email: "samotleriche@gmail.com",
  github: "https://github.com/samotleriche",
  linkedin: "https://www.linkedin.com/in/tomasleriche/",
  resume: "/resume.pdf",
  description:
    "Tomas Leriche is a software engineer and motion designer based in Santa Monica, California.",
};

type Project = {
  name: string;
  href: string;
  role: string;
  blurb: string;
  summary: string;
  tech?: string;
  practice?: string;
  featured?: boolean;
  video?: string;
  poster?: string;
};

export const projects: readonly Project[] = [
  {
    name: "Develocity",
    href: "https://develocity.ai",
    role: "Senior software engineer",
    blurb: "The public site for Gradle’s build platform. It used to be Gradle.com.",
    summary:
      "I built this with design and marketing while it was still Gradle.com. The name changed, and the old address redirects. Next.js for the site, GSAP for the motion, and a component library in Storybook. It’s a page a lot of developers actually pass through.",
    tech: "Next.js, GSAP, and Storybook.",
    practice:
      "September 2023 to December 2025. I worked with design and marketing on one site, from the Gradle.com launch through the rename to Develocity.",
    featured: true,
    video: "/work/develocity.webm",
    poster: "/work/develocity.jpg",
  },
  {
    name: "Moodies",
    href: "https://moodies-web-qyh1g2g31-leriche-media.vercel.app/",
    role: "Head of software development",
    blurb: "A fine-art collection by Asaf and Tomer Hanuka.",
    summary:
      "Moodies is 7,401 pieces from Asaf and Tomer Hanuka, generated from 32 emotion portraits they called Pure Souls. The mint was pay what you feel. The site also held the print shop and the plan for those prints to keep touring.",
    tech: "Next.js.",
    practice:
      "August 2022, at Long Lost Friends. I led engineering: staffed design and engineering, chose the architecture, and ran the pipeline from the portraits to the mint.",
    featured: true,
    video: "/work/moodies.webm",
    poster: "/work/moodies.jpg",
  },
  {
    name: "Ghosts of the Deep",
    href: "https://www.ghostsofthedeep.io/",
    role: "Head of software development",
    blurb: "A token-gated sci-fi series and game.",
    summary:
      "Ghosts of the Deep is a sci-fi series and scavenger hunt from Anonymous Content and Phil Gelatt. The site is where holders unlocked episodes, built ships, and played as the crew.",
    tech: "Next.js.",
    practice:
      "Long Lost Friends, 2022 to 2023. I led engineering on the site: staffed the team, chose the architecture, and kept design and development on one pipeline.",
    featured: true,
    video: "/work/ghosts.webm",
    poster: "/work/ghosts.jpg",
  },
  {
    name: "Ambush",
    href: "https://www.ambushdesign.io/",
    role: "Head of software development",
    blurb: "The Web3 home for the Tokyo fashion house.",
    summary:
      "This is Ambush’s public site for its digital work, from the POW! Reboot through the later collaborations on the page.",
    tech: "Nuxt.",
    practice:
      "Long Lost Friends, 2022 to 2023. I staffed design and engineering, chose the architecture, and ran the pipeline that shipped the site.",
    featured: true,
    video: "/work/ambush.webm",
    poster: "/work/ambush.jpg",
  },
  {
    name: "Cloud Niners",
    href: "https://cloud-niners-dlke4no7f-leriche-media.vercel.app/",
    role: "Head of software development",
    blurb: "A story site for a collection of animated aircraft.",
    summary:
      "Cloud Niners is a narrative site for 5,555 animated aircraft, told as a flight log. The artwork was made in Unreal Engine. The site is the hangar: the legend, the traits, and the flight path.",
    tech: "Next.js. The artwork was made in Unreal Engine.",
    practice:
      "The published flight path dates development to January through April 2022. At Long Lost Friends I led engineering, staffed design and engineering, and set the pipeline for the site.",
    video: "/work/cloud-niners.webm",
    poster: "/work/cloud-niners.jpg",
  },
  {
    name: "Paragons",
    href: "https://paragonsnft.com",
    role: "Product and architecture",
    blurb: "A Web3 product from Non-Fungible Labs.",
    summary:
      "Paragons came out of Non-Fungible Labs, later acquired by Futureverse. I worked on the product and the architecture underneath it: minting pages, an NFT marketplace, and interactive 3D on the web.",
    video: "/work/paragons.webm",
    poster: "/work/paragons.jpg",
  },
  {
    name: "Vandalz",
    href: "https://vandalz-web.vercel.app/",
    role: "Head of software development",
    blurb: "Whisbe’s 11,112-piece collection.",
    summary:
      "Vandalz is an 11,112-piece collection from Whisbe, who co-founded Long Lost Friends. The site was the public face of the mint.",
    tech: "Next.js.",
    practice:
      "June 2022. I led engineering at Long Lost Friends: staffed design and engineering, chose the architecture, and ran the pipeline through the mint.",
    video: "/work/vandalz.webm",
    poster: "/work/vandalz.jpg",
  },
  {
    name: "Meta Rica",
    href: "https://meta-rica-48nwzvc97-longlostfriends.vercel.app/",
    role: "Head of software development",
    blurb: "A site pairing virtual land with a resort in Costa Rica.",
    summary:
      "Meta Rica proposed a country club in two places: a metaverse, and 600 acres in Costa Rica. The site laid out the path from a free token to virtual land, then access to the real property.",
    tech: "Next.js.",
    practice:
      "Long Lost Friends, 2022 to 2023. I led engineering on the site, chose the architecture, and kept design and development on one pipeline.",
    video: "/work/meta-rica.webm",
    poster: "/work/meta-rica.jpg",
  },
  {
    name: "3D portfolio",
    href: "https://three-js-1.vercel.app",
    role: "Personal",
    blurb: "An earlier site, built to learn Three.js in public.",
    summary:
      "Before this site I made a portfolio as a 3D scene. It was a place to try Three.js where someone else could actually see it.",
    video: "/work/three-d.webm",
    poster: "/work/three-d.jpg",
  },
];

export const honorableMentions = [
  {
    name: "Adam Bomb Squad",
    detail: "The Hundreds’ digital collectible. The site is gone.",
  },
  {
    name: "GQ3",
    detail:
      "The site for GQ’s first digital-art drop, Issue 001: Change Is Good, in March 2023.",
  },
  {
    name: "LA Kings",
    detail:
      "The team’s first commemorative playoff collectible, in 2022, with Crypto.com.",
  },
] as const;

export const roles = [
  {
    org: "Gradle Inc.",
    title: "Senior software engineer",
    when: "Sep 2023 – Dec 2025",
    detail:
      "Built Gradle.com, now Develocity, in Next.js with design and marketing. Interfaces, GSAP motion, and a component library in Storybook.",
  },
  {
    org: "Long Lost Friends",
    title: "Head of software development",
    when: "Feb 2022 – Sep 2023",
    detail:
      "Led a nine-person engineering team. Staffed engineering and design, chose architectures, and set the workflows between them.",
  },
  {
    org: "Futureverse",
    title: "Senior full-stack software engineer",
    when: "Sep 2021 – Jan 2022",
    detail:
      "Non-Fungible Labs, later Futureverse. Minting pages, an NFT marketplace, and interactive 3D on the web.",
  },
  {
    org: "Atlassian",
    title: "Full-stack software engineer",
    when: "Mar 2021 – Sep 2021",
    detail:
      "Reusable React components in Storybook, and Magnolia CMS content wired into the buyer experience.",
  },
  {
    org: "Improving",
    title: "Full-stack software engineer",
    when: "Aug 2020 – Feb 2021",
    detail:
      "Formerly Object Partners. Reusable React interfaces, server-rendered Next.js, and a GraphQL API.",
  },
  {
    org: "Cognizant",
    title: "Full-stack software engineer",
    when: "Apr 2019 – Aug 2020",
    detail:
      "Spring Boot services and Angular interfaces, plus the CI pipelines that shipped them.",
  },
  {
    org: "University of New Mexico",
    title: "Graduate technical research assistant",
    when: "Aug 2016 – Jan 2019",
    detail:
      "Part-time. A Node.js API and MySQL database for a research team, with a data-entry interface in front of it.",
  },
] as const;

export const education = [
  {
    school: "UNM Anderson School",
    credential: "Master of Science in Information Systems and Assurance",
    years: "2018",
  },
  {
    school: "University of Puget Sound",
    credential: "Bachelor of Science in Molecular and Cellular Biology",
    years: "2014",
  },
] as const;

export const skills = [
  "TypeScript",
  "JavaScript",
  "React",
  "Next.js",
  "Tailwind",
  "Three.js",
  "R3F",
  "Rive",
  "Lottie",
  "Spline",
] as const;

export const alsoShipped = [
  "Java",
  "Spring Boot",
  "Angular",
  "GraphQL",
  "Node.js",
  "MySQL",
] as const;

export const now = {
  updated: "October 2026",
  items: [
    {
      label: "Work",
      text: "I left Gradle after a little over two years on Gradle.com. Right now I’m traveling and working on personal projects, some of them software.",
    },
    {
      label: "Motion",
      text: "The homepage cube carries noise contours on each face. Perlin, simplex, or value noise, cut into lines. It drifts, turns, and you can drag it. Tune, under the cube, opens the controls. The Rive portrait, idle and a hover state, lives in the lab.",
    },
    {
      label: "Writing",
      text: "This site is where finished notes will live. I’ve been journaling privately; the public pieces start small and grow from here.",
    },
    {
      label: "Place",
      text: "Santa Monica, California.",
    },
  ],
} as const;

export function getSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const production = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (production) return `https://${production}`;
  const vercel = process.env.VERCEL_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}
