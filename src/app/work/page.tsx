import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/site/page-header";
import ProjectVideo from "@/components/site/project-video";
import RevealHeading from "@/components/site/heading-reveal";
import { honorableMentions, projects } from "@/lib/site";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected work by Tomas Leriche, including Develocity, Moodies, and Ghosts of the Deep.",
};

export default function WorkPage() {
  return (
    <div className="w-section py-16 md:py-24">
      <PageHeader eyebrow="Work" title="Things with a URL.">
        The public ones. Roles without a page to point at are on the about page.
      </PageHeader>

      <div className="mt-16 flex flex-col">
        {projects.map((project, index) => (
          <article
            key={project.name}
            className="grid items-start gap-8 border-t border-line py-12 md:grid-cols-2 md:gap-12 md:py-16"
          >
            <div>
              <p className="text-sm text-faint">
                {String(index + 1).padStart(2, "0")}
              </p>
              <RevealHeading
                as="h2"
                inView
                text={project.name}
                className="mt-3 font-serif text-4xl tracking-tight md:text-5xl"
              />
              <p className="mt-3 text-sm text-accent">{project.role}</p>
              <p className="mt-6 text-lg leading-relaxed text-muted">
                {project.summary}
              </p>
              {project.tech || project.practice ? (
                <dl className="mt-6 space-y-4 text-sm leading-relaxed">
                  {project.tech ? (
                    <div>
                      <dt className="text-faint">Technology</dt>
                      <dd className="mt-1 text-muted">{project.tech}</dd>
                    </div>
                  ) : null}
                  {project.practice ? (
                    <div>
                      <dt className="text-faint">Planning</dt>
                      <dd className="mt-1 text-muted">{project.practice}</dd>
                    </div>
                  ) : null}
                </dl>
              ) : null}
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-1.5 text-sm text-ink hover:text-accent"
              >
                {project.href.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                <ArrowUpRight className="size-4" />
              </a>
            </div>
            {project.video && project.poster ? (
              <ProjectVideo
                src={project.video}
                poster={project.poster}
                label={`Scroll through ${project.name}`}
              />
            ) : null}
          </article>
        ))}
      </div>

      <section className="border-t border-line py-12 md:py-16">
        <h2 className="font-serif text-3xl tracking-tight">Honorable mentions</h2>
        <p className="mt-3 max-w-xl text-muted">
          These shipped. The sites are gone, so there is nothing to link.
        </p>
        <ul className="mt-8">
          {honorableMentions.map((item) => (
            <li key={item.name} className="border-t border-line py-5">
              <p className="text-ink">{item.name}</p>
              <p className="mt-1 max-w-2xl text-muted">{item.detail}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
