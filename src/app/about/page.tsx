import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/site/page-header";
import RevealHeading from "@/components/site/heading-reveal";
import { alsoShipped, education, roles, site, skills } from "@/lib/site";
import profile from "./profilePic.jpg";

export const metadata: Metadata = {
  title: "About",
  description: site.description,
};

export default function AboutPage() {
  return (
    <div className="w-section py-16 md:py-24">
      <PageHeader eyebrow="About" title="Eight years in, still building.">
        Creative and practical engineer, with deep pre-AI experience and
        fluency in AI.
      </PageHeader>

      <div className="mt-14 grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="relative aspect-[4/5] w-full max-w-[13rem] overflow-hidden rounded-2xl bg-surface">
            <Image
              src={profile}
              alt="Tomas Leriche"
              fill
              priority
              className="object-cover"
              sizes="208px"
            />
          </div>
        </div>
        <div className="max-w-xl space-y-5 text-lg leading-relaxed text-muted lg:col-span-8">
          <p>
            I am the software engineer and technology consultant for O Ninho
            Properties, a six-unit hospitality property in Fuseta, Portugal. I
            lead the direct-booking site and the reservation channels around it.
          </p>
          <p>
            Before that I was a senior software engineer at Gradle, where I
            built Gradle.com, now Develocity. At Long Lost Friends I started as
            a senior software engineer and was promoted to Head of software
            development. I also worked as a full-stack engineer at Atlassian,
            Improving, and Cognizant.
          </p>
          <p>
            I work across the stack, with the focus on UX, UI, and creative
            experiences. Rive, Lottie, Spline, and Three.js are the tools I
            reach for when a page should feel like more than a document.
          </p>
          <p>
            I studied information systems at UNM Anderson, and molecular and
            cellular biology at the University of Puget Sound. English is
            native, French is fluent, and Spanish is conversational. I live in
            Santa Monica.
          </p>
          <p className="flex flex-wrap gap-x-5 gap-y-2">
            <a
              className="text-accent underline decoration-accent/40 underline-offset-4"
              href={`mailto:${site.email}`}
            >
              {site.email}
            </a>
            <a
              className="text-accent underline decoration-accent/40 underline-offset-4"
              href={site.resume}
              download="Tomas-Leriche-Resume.pdf"
            >
              Resume
            </a>
          </p>
        </div>
      </div>

      <section className="mt-20 border-t border-line pt-12">
        <RevealHeading
          as="h2"
          inView
          text="Experience"
          className="font-serif text-3xl tracking-tight"
        />
        <ol className="mt-8">
          {roles.map((role) => (
            <li
              key={role.org}
              className="grid gap-2 border-t border-line py-6 md:grid-cols-12 md:gap-6"
            >
              <div className="md:col-span-4">
                <p className="text-ink">{role.org}</p>
                <p className="mt-1 text-sm text-accent">{role.when}</p>
              </div>
              <div className="md:col-span-8">
                <p className="text-ink">{role.title}</p>
                <p className="mt-1 text-muted">{role.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-8 grid gap-12 border-t border-line pt-12 md:grid-cols-2">
        <div>
          <RevealHeading
            as="h2"
            inView
            text="Education"
            className="font-serif text-3xl tracking-tight"
          />
          <ul className="mt-6 space-y-5">
            {education.map((item) => (
              <li key={item.school}>
                <p className="text-ink">{item.credential}</p>
                <p className="mt-1 text-sm text-muted">
                  {item.school} · {item.years}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <RevealHeading
            as="h2"
            inView
            text="Tools"
            className="font-serif text-3xl tracking-tight"
          />
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-3">
            {skills.map((skill) => (
              <li key={skill} className="text-ink">
                {skill}
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-md text-sm leading-relaxed text-muted">
            Earlier work also ran through {alsoShipped.slice(0, -1).join(", ")},
            and {alsoShipped.at(-1)}. The motion
            experiments live in the{" "}
            <Link href="/experiments" className="text-accent">
              lab
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
