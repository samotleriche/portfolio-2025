"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import HeroMark from "@/components/hero-mark";
import CubeControls from "@/components/cube-controls";
import type { CubeDrag } from "@/components/noise-cube";
import RevealHeading from "@/components/site/heading-reveal";
import {
  cubeDefaults,
  readCubeSettings,
  type CubeSettings,
} from "@/lib/cube-settings";
import { site } from "@/lib/site";

export default function HomeHero() {
  const drag = useRef<CubeDrag>({ x: -0.7, y: 1.08 });
  const gesture = useRef({ active: false, x: 0, y: 0 });
  const [tuning, setTuning] = useState(false);
  const [settings, setSettings] = useState<CubeSettings>(cubeDefaults);

  useEffect(() => {
    setSettings(readCubeSettings());
  }, []);

  function onMove(event: React.PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    event.currentTarget.style.setProperty("--mx", `${x * 100}%`);
    event.currentTarget.style.setProperty("--my", `${y * 100}%`);
  }

  return (
    <section className="w-section flex min-h-[calc(100svh-var(--h-navbar))] flex-col justify-center py-16 md:py-20">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-7">
          <p className="text-[0.72rem] font-medium tracking-[0.22em] text-accent uppercase">
            {site.location}
          </p>
          <RevealHeading
            by="line"
            rule
            text={"Tomas\nLeriche"}
            className="mt-5 font-serif text-[clamp(4.2rem,10vw,7.4rem)] leading-[0.86] font-medium tracking-[-0.04em]"
          />
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
            {site.role}. I build for the web, and I like when it moves.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/work"
              className="btn-fill inline-flex items-center rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-ink"
            >
              See the work
            </Link>
            <Link
              href="/blog"
              className="btn-line inline-flex items-center rounded-full border border-line px-5 py-2.5 text-sm text-ink"
            >
              Read the writing
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-faint">
            <a className="link-draw" href={site.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a className="link-draw" href={site.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a className="link-draw" href={site.resume} download="Tomas-Leriche-Resume.pdf">
              Resume
            </a>
            <a className="link-draw" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div
            className="relative mx-auto aspect-square w-full max-w-[28rem] cursor-grab touch-none active:cursor-grabbing"
            onPointerDown={(event) => {
              gesture.current = {
                active: true,
                x: event.clientX,
                y: event.clientY,
              };
              event.currentTarget.setPointerCapture(event.pointerId);
            }}
            onPointerMove={(event) => {
              onMove(event);
              if (!gesture.current.active) return;
              const dx = event.clientX - gesture.current.x;
              const dy = event.clientY - gesture.current.y;
              gesture.current.x = event.clientX;
              gesture.current.y = event.clientY;
              drag.current.y += dx * 0.01;
              drag.current.x += dy * 0.01;
            }}
            onPointerUp={() => {
              gesture.current.active = false;
            }}
            onPointerCancel={() => {
              gesture.current.active = false;
            }}
          >
            <div aria-hidden className="cube-field pointer-events-none absolute -inset-6" />
            <div className="pointer-events-none relative h-full w-full">
              <HeroMark settings={settings} drag={drag} />
            </div>
          </div>
          <p className="mt-2 text-center text-sm text-faint">
            Noise contours on a cube. Drag to turn it.
            <button
              type="button"
              className="tune-ring ml-2"
              aria-expanded={tuning}
              aria-controls="cube-controls"
              onClick={() => setTuning((open) => !open)}
            >
              {tuning ? "Close" : "Tune"}
            </button>
            <Link
              href="/experiments"
              className="link-draw ml-2 inline-flex items-center gap-1 text-muted"
            >
              More in the lab
              <ArrowUpRight className="size-3.5" />
            </Link>
          </p>
        </div>
      </div>
      {tuning ? (
        <CubeControls
          settings={settings}
          onChange={setSettings}
          onClose={() => setTuning(false)}
        />
      ) : null}
    </section>
  );
}
