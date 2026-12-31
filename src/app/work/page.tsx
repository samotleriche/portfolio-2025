import type { Metadata } from "next";
import ProjectIndex from "@/components/project-index";
import PageHeader from "@/components/site/page-header";
import { honorableMentions, projects } from "@/lib/site";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected work by Tomas Leriche, including Develocity, Moodies, and Ghosts of the Deep.",
};

export default function WorkPage() {
  return (
    <div className="w-section py-16 md:py-24">
      <PageHeader title="Things with a URL.">
        Some are still public. Others remain only on a development server. Roles
        without a page are on the about page.
      </PageHeader>

      <div className="mt-16 md:mt-24">
        <ProjectIndex projects={projects} />
      </div>

      <section className="mt-28 md:mt-40">
        <h2 className="font-display text-3xl md:text-5xl">Honorable mentions</h2>
        <p className="mt-4 max-w-xl text-muted">
          These shipped. The sites are gone, so there is nothing to link.
        </p>
        <ul className="mt-10 grid gap-10 md:grid-cols-3">
          {honorableMentions.map((item) => (
            <li key={item.name}>
              <h3 className="text-lg font-semibold">{item.name}</h3>
              <p className="mt-2 text-muted">{item.detail}</p>
              <p className="mt-2 text-sm text-faint">{item.tech}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
