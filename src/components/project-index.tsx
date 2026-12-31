"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { dropGround, wearGround } from "@/lib/ground";
import type { Project } from "@/lib/site";

/** A list where pointing at a project puts the whole page in its colours. */
export default function ProjectIndex({ projects }: { projects: readonly Project[] }) {
  const [active, setActive] = useState<number | null>(null);
  const [high, setHigh] = useState(false);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => dropGround, []);

  function show(index: number, row: Element) {
    if (index === active) return;
    setHigh(row.getBoundingClientRect().top > innerHeight / 2);
    if (active !== null) videos.current[active]?.pause();
    setActive(index);
    wearGround(projects[index]);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      videos.current[index]?.play().catch(() => {});
    }
  }

  function clear() {
    if (active === null) return;
    videos.current[active]?.pause();
    setActive(null);
    wearGround(null);
  }

  return (
    <div className="index" data-active={active !== null || undefined} onPointerLeave={clear}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) clear(); }}>
      <ul>
        {projects.map((project, index) => (
          <li key={project.slug} id={project.slug} data-on={active === index || undefined}>
            <Link
              href={`/work/${project.slug}`}
              onPointerEnter={(event) => { if (event.pointerType === "mouse") show(index, event.currentTarget); }}
              onFocus={(event) => { if (event.target.matches(":focus-visible")) show(index, event.currentTarget); }}
            >
              <span className="index-name">{project.name}</span>
              <span className="index-note">{project.blurb}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="index-preview" data-high={high || undefined} aria-hidden>
        {projects.map((project, index) => (
          <video
            key={project.slug}
            ref={(element) => { videos.current[index] = element; }}
            data-on={active === index || undefined}
            src={project.video}
            poster={project.poster}
            muted loop playsInline preload="none"
          />
        ))}
      </div>
    </div>
  );
}
