import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectVideo from "@/components/site/project-video";
import { nameWidth } from "@/lib/format";
import { groundCss, groundVars } from "@/lib/ground";
import { projects } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.blurb,
    openGraph: {
      title: project.name,
      description: project.blurb,
      images: project.poster ? [project.poster] : undefined,
    },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <article data-project>
      <style>{groundCss(project)}</style>

      {/* Same measurements as the homepage reel, so the picture and the name
          stay where they were when you arrive from there. */}
      <header className="project-top">
        <div className="film-box">
          <ProjectVideo
            src={project.video!}
            poster={project.poster!}
            label={`Screen recording of ${project.name}`}
          />
        </div>
        <div className="stop-foot">
          <h1 className="stop-name" style={nameWidth(project.name)}>
            {project.name}
          </h1>
          <div className="stop-note">
            <p>{project.blurb}</p>
            <a href={project.href} target="_blank" rel="noreferrer" className="link-solid">
              Visit the site
            </a>
          </div>
        </div>
      </header>

      <div className="w-section grid gap-14 py-20 md:py-32 lg:grid-cols-[1.7fr_1fr] lg:gap-24">
        <p className="text-2xl leading-snug text-pretty md:text-4xl md:leading-[1.22]">
          {project.summary}
        </p>
        <dl className="space-y-8 leading-relaxed">
          <Fact term="My role">{project.role}</Fact>
          {project.practice ? <Fact term="How it ran">{project.practice}</Fact> : null}
          {project.tech ? <Fact term="Built with">{project.tech}</Fact> : null}
        </dl>
      </div>

      <Link href={`/work/${next.slug}`} className="project-next" style={groundVars(next)}>
        Next project
        <span className="stop-name" style={nameWidth(next.name)}>
          <span>{next.name}</span>
        </span>
      </Link>
    </article>
  );
}

function Fact({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="font-semibold">{term}</dt>
      <dd className="mt-1 text-muted">{children}</dd>
    </div>
  );
}
