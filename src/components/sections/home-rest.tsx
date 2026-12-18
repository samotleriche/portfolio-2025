import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ProjectVideo from "@/components/site/project-video";
import RevealHeading from "@/components/site/heading-reveal";
import ContactForm from "@/components/contact-form";
import { now, projects } from "@/lib/site";
import { formatCategory, formatDate } from "@/lib/format";
import type { BlogListItem } from "@/lib/blog-server";

export default function HomeRest({ latest }: { latest: BlogListItem | null }) {
  return (
    <>
      <section className="w-section border-t border-line py-16 md:py-24">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-[0.72rem] font-medium tracking-[0.22em] text-accent uppercase">
              Selected work
            </p>
            <RevealHeading
              as="h2"
              inView
              text="Recent work."
              className="mt-3 font-serif text-4xl tracking-tight md:text-5xl"
            />
          </div>
          <Link href="/work" className="link-draw hidden text-sm text-muted sm:inline">
            See all
          </Link>
        </div>

        <ol className="mt-10 divide-y divide-line border-y border-line">
          {projects.filter((project) => project.featured).map((project, index) => (
            <li
              key={project.name}
              className="grid items-center gap-4 py-6 md:grid-cols-12 md:gap-6"
            >
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="group grid gap-3 transition-colors md:col-span-8 md:grid-cols-8 md:items-center md:gap-6"
              >
                <span className="inline-block origin-left text-sm text-faint transition duration-200 group-hover:scale-125 group-hover:text-accent group-focus-visible:scale-125 group-focus-visible:text-accent md:col-span-1">
                  0{index + 1}
                </span>
                <span className="font-serif text-3xl tracking-tight text-ink transition-colors group-hover:text-accent group-focus-visible:text-accent md:col-span-3">
                  {project.name}
                </span>
                <span className="text-muted transition-colors group-hover:text-ink group-focus-visible:text-ink md:col-span-3">
                  {project.blurb}
                </span>
                <span className="inline-flex items-center gap-1 text-sm text-faint transition-colors group-hover:text-accent group-focus-visible:text-accent md:col-span-1 md:justify-end">
                  Visit
                  <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-focus-visible:-translate-y-0.5 group-focus-visible:translate-x-0.5" />
                </span>
              </a>
              {project.video && project.poster ? (
                <div className="md:col-span-4">
                  <ProjectVideo
                    size="compact"
                    src={project.video}
                    poster={project.poster}
                    label={`Scroll through ${project.name}`}
                  />
                </div>
              ) : null}
            </li>
          ))}
        </ol>
        <div className="mt-10">
          <Link
            href="/work"
            className="btn-fill inline-flex items-center rounded-full px-5 py-2.5 text-sm font-medium"
          >
            See more
          </Link>
        </div>
      </section>

      <section className="w-section grid gap-12 border-t border-line py-16 md:grid-cols-12 md:py-24">
        <div className="md:col-span-4">
          <p className="text-[0.72rem] font-medium tracking-[0.22em] text-accent uppercase">
            In progress
          </p>
          <RevealHeading
            as="h2"
            inView
            text="Current Projects"
            className="mt-3 font-serif text-4xl tracking-tight"
          />
          <p className="mt-4 text-sm text-faint">Updated {now.updated}</p>
        </div>
        <ul className="md:col-span-8">
          {now.items.map((item) => (
            <li
              key={item.label}
              className="grid gap-2 border-t border-line py-5 sm:grid-cols-[8.5rem_1fr] sm:gap-6"
            >
              <span className="text-sm text-accent">{item.label}</span>
              <span className="leading-relaxed text-muted">{item.text}</span>
            </li>
          ))}
          <li className="border-t border-line pt-5">
            <Link href="/now" className="link-draw text-sm text-ink">
              View details
            </Link>
          </li>
        </ul>
      </section>

      <section className="w-section border-t border-line py-16 md:py-24">
        <p className="text-[0.72rem] font-medium tracking-[0.22em] text-accent uppercase">
          Writing
        </p>
        {latest ? (
          <Link href={latest.href} className="group mt-6 block max-w-3xl">
            <p className="text-sm text-faint">
              {formatCategory(latest.category)} · {formatDate(latest.date)} ·{" "}
              {latest.readingTime}
            </p>
            <RevealHeading
              as="h2"
              inView
              text={latest.title}
              className="mt-3 font-serif text-4xl tracking-tight transition-colors group-hover:text-accent md:text-5xl"
            />
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
              {latest.description}
            </p>
          </Link>
        ) : (
          <RevealHeading
            as="h2"
            inView
            text="The notebook is open. The first published note will land here."
            className="mt-4 max-w-xl font-serif text-4xl tracking-tight"
          />
        )}
        <Link
          href="/blog"
          className="link-draw mt-8 inline-flex text-sm text-ink"
        >
          All writing
        </Link>
      </section>

      <section className="w-section border-t border-line py-16 md:py-20">
        <p className="max-w-xl font-serif text-3xl leading-snug tracking-tight md:text-4xl">
          If you want to talk about a project, or the work, send a note.
        </p>
        <ContactForm />
      </section>
    </>
  );
}
