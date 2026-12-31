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

export type Project = {
  /** URL segment for the project page. */
  slug: string;
  name: string;
  /** Page colour while this project is in front, taken from the project itself. */
  ground: string;
  /** Type colour on that ground. Keep the pair at 4.5:1 or better. */
  ink: string;
  href: string;
  role: string;
  blurb: string;
  summary: string;
  tech?: string;
  practice?: string;
  featured?: boolean;
  video?: string;
  poster?: string;
  /** A better single picture than the first frame, where that frame is dull. */
  still?: string;
  /** Seconds into the recording where a short glimpse of it should start. */
  videoStart?: number;
};

export const projects: readonly Project[] = [
  {
    slug: "gugli-gallery",
    name: "Gugli Gallery",
    ground: "#ff8dbd",
    ink: "#17120f",
    href: "https://gugli-gallery.vercel.app/wall",
    role: "Creative direction, photography, and web development",
    blurb: "I documented Laurent Gugli’s work and built his online gallery.",
    summary:
      "I photographed, measured, and catalogued Laurent Gugli’s paintings, drawings, and painted objects. I led the creative direction and built the entire site, including an interactive gallery wall where you can arrange the work by color or size, look closer at a piece, and save your favorites.",
    tech: "TypeScript, React, Next.js, Cloudflare R2, and Vercel.",
    featured: true,
    video: "/work/gugli.webm",
    poster: "/work/gugli.jpg",
  },
  {
    slug: "develocity",
    name: "Develocity",
    ground: "#57c4c8",
    ink: "#0b1416",
    href: "https://develocity.ai",
    role: "Senior software engineer",
    blurb: "The public site for Gradle’s build platform. It used to be Gradle.com.",
    summary:
      "I built this with design and marketing while it was still Gradle.com. The name changed, and the old address redirects. Next.js for the site, GSAP for the motion, and a component library in Storybook. It’s a page a lot of developers actually pass through.",
    tech: "TypeScript, React, Next.js, Tailwind CSS, GSAP, Storybook, Vitest, Playwright, GitHub Actions, Pardot, Figma, Spline, Rive, Google Tag Manager, and Google Analytics.",
    practice:
      "September 2023 to December 2025. I worked with design and marketing on one site, from the Gradle.com launch through the rename to Develocity.",
    featured: true,
    video: "/work/develocity.webm",
    poster: "/work/develocity.jpg",
  },
  {
    slug: "moodies",
    name: "Moodies",
    ground: "#a81c62",
    ink: "#f8ff52",
    href: "https://moodies-web-qyh1g2g31-leriche-media.vercel.app/",
    role: "Head of software development",
    blurb: "A fine-art collection by Asaf and Tomer Hanuka.",
    summary:
      "Moodies is 7,401 pieces from Asaf and Tomer Hanuka, generated from 32 emotion portraits they called Pure Souls. The mint was pay what you feel. The site also held the print shop and the plan for those prints to keep touring.",
    tech: "TypeScript, React, Next.js, Vercel, Solidity, ethers.js, GSAP, and Google Analytics.",
    practice:
      "August 2022, at Long Lost Friends. I led engineering: staffed design and engineering, chose the architecture, and ran the pipeline from the portraits to the mint.",
    featured: true,
    video: "/work/moodies.webm",
    poster: "/work/moodies.jpg",
  },
  {
    slug: "ghosts-of-the-deep",
    name: "Ghosts of the Deep",
    ground: "#0a0e10",
    ink: "#bfe6f2",
    href: "https://www.ghostsofthedeep.io/",
    role: "Head of software development",
    blurb: "A token-gated sci-fi series and game.",
    summary:
      "Ghosts of the Deep is a sci-fi series and scavenger hunt from Anonymous Content and Phil Gelatt. The site is where holders unlocked episodes, built ships, and played as the crew.",
    tech: "TypeScript, React, Next.js, Vercel, and Google Analytics.",
    practice:
      "Long Lost Friends, 2022 to 2023. I built it myself, with a designer.",
    featured: true,
    video: "/work/ghosts.webm",
    poster: "/work/ghosts.jpg",
    still: "/work/ghosts-still.jpg",
    videoStart: 2,
  },
  {
    slug: "ambush",
    name: "Ambush",
    ground: "#5cf23c",
    ink: "#0b0f0a",
    href: "https://www.ambushdesign.io/",
    role: "Head of software development",
    blurb: "The Web3 home for the Tokyo fashion house.",
    summary:
      "This is Ambush’s public site for its digital work, from the POW! Reboot through the later collaborations on the page.",
    tech: "TypeScript, Nuxt, Vercel, and Google Analytics.",
    practice:
      "Long Lost Friends, 2022 to 2023. I staffed design and engineering, chose the architecture, and ran the pipeline that shipped the site.",
    featured: true,
    video: "/work/ambush.webm",
    poster: "/work/ambush.jpg",
  },
  {
    slug: "cloud-niners",
    name: "Cloud Niners",
    ground: "#ffc62e",
    ink: "#17120a",
    href: "https://cloud-niners-dlke4no7f-leriche-media.vercel.app/",
    role: "Head of software development",
    blurb: "A story site for a collection of animated aircraft.",
    summary:
      "Cloud Niners is a narrative site for 5,555 animated aircraft, told as a flight log. The site is the hangar: the legend, the traits, and the flight path.",
    tech: "TypeScript, React, Next.js, Vercel, and GSAP. The side scrolling was done in GSAP.",
    practice:
      "The published flight path dates development to January through April 2022. At Long Lost Friends I led engineering, staffed design and engineering, and set the pipeline for the site.",
    video: "/work/cloud-niners.webm",
    poster: "/work/cloud-niners.jpg",
  },
  {
    slug: "paragons",
    name: "Paragons",
    ground: "#6d28b8",
    ink: "#ffffff",
    href: "https://paragons-pvl6znwmu-paragons.vercel.app/",
    role: "Product and architecture",
    blurb: "A Web3 product from Non-Fungible Labs.",
    summary:
      "Paragons came out of Non-Fungible Labs, later acquired by Futureverse. I worked on the product and the architecture underneath it: minting pages, an NFT marketplace, and interactive 3D on the web.",
    tech: "TypeScript, React, Next.js, Three.js, GSAP, SCSS, Web3.js, and ethers.js.",
    video: "/work/paragons.webm",
    poster: "/work/paragons.jpg",
  },
  {
    slug: "vandalz",
    name: "Vandalz",
    ground: "#b92a17",
    ink: "#ffffff",
    href: "https://vandalz-web.vercel.app/",
    role: "Lead Engineer",
    blurb: "Whisbe’s 11,112-piece collection.",
    summary:
      "Vandalz is an 11,112-piece collection from Whisbe, who co-founded Long Lost Friends. The site was the public face of the collection.",
    tech: "TypeScript, React, Next.js, Vercel, Solidity, and ethers.js.",
    practice:
      "June 2022. I led engineering at Long Lost Friends: staffed design and engineering, chose the architecture, and ran the pipeline through the mint.",
    video: "/work/vandalz.webm",
    poster: "/work/vandalz.jpg",
  },
  {
    slug: "meta-rica",
    name: "Meta Rica",
    ground: "#1fcabd",
    ink: "#071d1b",
    href: "https://meta-rica-48nwzvc97-longlostfriends.vercel.app/",
    role: "Head of software development",
    blurb: "A site pairing virtual land with a resort in Costa Rica.",
    summary:
      "Meta Rica proposed a country club in two places: a metaverse, and 600 acres in Costa Rica. The site laid out the path from a free token to virtual land, then access to the real property.",
    tech: "TypeScript, React, Next.js, Vercel, Solidity, and ethers.js.",
    practice:
      "Long Lost Friends, 2022 to 2023. I led engineering on the site, chose the architecture, and kept design and development on one pipeline.",
    video: "/work/meta-rica.webm",
    poster: "/work/meta-rica.jpg",
  },
  {
    slug: "3d-portfolio",
    name: "3D portfolio",
    ground: "#c9a27a",
    ink: "#1b130c",
    href: "https://three-js-1.vercel.app",
    role: "Personal",
    blurb: "An earlier site, built to learn Three.js in public.",
    summary:
      "Before this site I made a portfolio as a 3D scene. It was a place to try Three.js where someone else could actually see it.",
    tech: "React, Next.js, Three.js, and R3F.",
    video: "/work/three-d.webm",
    poster: "/work/three-d.jpg",
  },
];

export const honorableMentions = [
  {
    name: "Adam Bomb Squad",
    mark: "ABS",
    detail: "The Hundreds’ digital collectible. The site is gone.",
    tech: "TypeScript, React, Next.js, Vercel, AWS, and Sanity.",
  },
  {
    name: "GQ3",
    mark: "GQ",
    detail:
      "The site for GQ’s first digital-art drop, Issue 001: Change Is Good, in March 2023.",
    tech: "TypeScript, React, Next.js, Vercel, and Webflow.",
  },
  {
    name: "LA Kings",
    mark: "LA",
    detail:
      "The team’s first commemorative playoff collectible, in 2022, with Crypto.com.",
    tech: "TypeScript, React, Next.js, and Vercel.",
  },
] as const;

export const roles = [
  {
    org: "O Ninho Properties",
    title: "Software engineer & technology consultant",
    when: "Mar 2026 – Present",
    detail:
      "Lead development of a direct-booking site for a six-unit hospitality property in Fuseta, Portugal. I also manage reservation channels, advise on technology and operations, and coordinate the commercial launch.",
  },
  {
    org: "Gradle Inc.",
    title: "Senior software engineer",
    when: "Sep 2023 – Dec 2025",
    detail:
      "Built Gradle.com, now Develocity, in Next.js with design and marketing. Interfaces, GSAP motion, and a component library in Storybook.",
  },
  {
    org: "Long Lost Friends",
    title: "Senior software engineer, then Head of software development",
    when: "Sep 2021 – Sep 2023",
    detail:
      "Started as a senior software engineer and was promoted to Head. Led a nine-person team, and shipped minting pages, a marketplace, and interactive 3D. The first stretch was with Non-Fungible Labs, later Futureverse.",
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
  "Grok Build",
  "Claude",
  "Cursor",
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
  updated: "December 2026",
  items: [
    {
      label: "O Ninho Properties",
      text: "Software engineer and technology consultant for a six-unit hospitality property in Fuseta, Portugal. I am building the direct-booking website, setting up reservation channels across the site, Airbnb, and Booking.com, and advising on technology, operations, and launch.",
    },
    {
      label: "Favorite stack",
      text: "Next.js, React, TypeScript, PostgreSQL, Stripe, Vercel, and Grok Build.",
    },
    {
      label: "Independent",
      text: "Personal software work, including this site: interface engineering, motion, and interactive 3D on the web.",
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
