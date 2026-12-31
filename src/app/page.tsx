import Link from "next/link";
import ProjectIndex from "@/components/project-index";
import Reel from "@/components/reel/reel";
import { now, projects } from "@/lib/site";

export default function Home() {
  const [current] = now.items;

  return (
    <Reel>
      <section className="w-section py-24 md:py-36">
        <div className="mb-10 flex items-baseline justify-between gap-6">
          <h2 className="font-display text-3xl md:text-5xl">More work</h2>
          <Link href="/work" className="link-solid">All of it</Link>
        </div>
        <ProjectIndex projects={projects.filter((project) => !project.featured)} />
      </section>

      <section className="w-section grid gap-8 pb-28 md:grid-cols-[1fr_2fr] md:pb-44">
        <h2 className="font-display text-3xl md:text-5xl">Now</h2>
        <div>
          <p className="text-xl leading-snug text-pretty md:text-3xl">{current.text}</p>
          <Link href="/now" className="link-solid mt-8 inline-block">What else I’m on</Link>
        </div>
      </section>
    </Reel>
  );
}
