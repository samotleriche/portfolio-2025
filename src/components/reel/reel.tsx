"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Pause, Play } from "lucide-react";
import ContactForm from "@/components/contact-form";
import { dropGround, groundCss, groundVars, house, wearGround } from "@/lib/ground";
import { projects, site } from "@/lib/site";
import { nameWidth } from "@/lib/format";
import type { Ground } from "./scene";

const stops = projects.filter((project) => project.featured);
// The featured projects sit side by side on the ribbon, in front of the rest.
const reel = [...stops, ...projects.filter((project) => !project.featured)];

const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function Reel({ children }: { children: ReactNode }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const hero = useRef<HTMLElement>(null);
  const stage = useRef<HTMLElement>(null);
  const close = useRef<HTMLElement>(null);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);
  const [live, setLive] = useState(false);
  const [ground, setGround] = useState<Ground>("house");

  // Before paint, so arriving from another page never shows the wrong colour.
  useBrowserLayoutEffect(() => {
    wearGround(house);
    return dropGround;
  }, []);

  useEffect(() => {
    // Without motion or WebGL the page stays as the server sent it: the name,
    // then every project as its own coloured panel.
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return wearByPosition(stage.current!, close.current!);
    }
    let cancelled = false;
    let unmount: (() => void) | undefined;
    Promise.all([import("./scene"), document.fonts.ready])
      .then(([{ mountReel }]) => {
        if (cancelled) return;
        setLive(true);
        // Measure after the live layout is in place.
        requestAnimationFrame(() => {
          if (cancelled) return;
          unmount = mountReel(
            { canvas: canvas.current!, hero: hero.current!, stage: stage.current!, close: close.current! },
            {
              projects: reel,
              stops: stops.length,
              isPaused: () => pausedRef.current,
              onGround: (next) => {
                setGround(next);
                wearGround(next === "theme" ? null : next === "house" ? house : reel[next]);
              },
            }
          );
        });
      })
      .catch(() => setLive(false));
    return () => {
      cancelled = true;
      unmount?.();
    };
  }, []);

  function goTo(index: number) {
    const top = stage.current!.getBoundingClientRect().top + scrollY;
    const step = (stage.current!.offsetHeight - innerHeight) / (stops.length - 1);
    scrollTo({ top: top + step * index });
  }

  return (
    <div className="reel" data-live={live || undefined}>
      <style>{groundCss(house)}</style>
      <canvas ref={canvas} className="reel-canvas" aria-hidden />

      <section ref={hero} className="hero">
        <h1 data-type className="hero-name">
          <span>Tomas</span> <span>Leriche</span>
        </h1>
        <div className="hero-foot">
          <p>
            {site.role}. I build for the web, and I like when it moves.
          </p>
          <a href="#work" className="link-draw">
            Unwind the work
          </a>
        </div>
      </section>

      <section ref={stage} id="work" className="stage" aria-label="Selected work">
        <ol className="stage-pin">
          {stops.map((project, index) => (
            <li
              key={project.slug}
              className="stop"
              style={groundVars(project)}
              data-state={ground === index ? "on" : typeof ground === "number" && ground > index ? "past" : "next"}
              onFocus={(event) => {
                if (live && ground !== index && event.target.matches(":focus-visible")) goTo(index);
              }}
            >
              <Link href={`/work/${project.slug}`} className="film-box" tabIndex={-1} aria-hidden>
                <Image src={project.poster!} alt="" fill sizes="(min-width: 768px) 64vw, 88vw" />
              </Link>
              <div className="stop-foot">
                <h2 className="stop-name" style={nameWidth(project.name)}>
                  <span>{project.name}</span>
                </h2>
                <div className="stop-note">
                  <p>{project.blurb}</p>
                  <p className="text-muted">{project.role}</p>
                  <Link href={`/work/${project.slug}`} className="link-solid">
                    See the project<span className="sr-only">: {project.name}</span>
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {live && ground !== "theme" ? (
        <button
          type="button"
          className="reel-pause"
          onClick={() => {
            pausedRef.current = !paused;
            setPaused(!paused);
          }}
        >
          {paused ? <Play size={14} aria-hidden /> : <Pause size={14} aria-hidden />}
          {paused ? "Play motion" : "Pause motion"}
        </button>
      ) : null}

      <div className="reel-between">{children}</div>

      <section ref={close} id="contact" className="close" style={groundVars(house)}>
        <h2 data-type className="close-name">
          <span>Let’s</span> <span>talk</span>
        </h2>
        <div className="close-body">
          <p>
            Tell me about a project, or the work. You can also write to{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
          <ContactForm />
        </div>
      </section>
    </div>
  );
}

/** The still version: the page takes the colour of whatever fills it. */
function wearByPosition(stage: HTMLElement, close: HTMLElement) {
  const update = () => {
    const middle = innerHeight / 2;
    const above = (element: Element) => element.getBoundingClientRect().top < middle;
    const index = [...stage.querySelectorAll(".stop")].filter(above).length - 1;
    if (above(close)) wearGround(house);
    else if (stage.getBoundingClientRect().bottom < middle) wearGround(null);
    else wearGround(index < 0 ? house : stops[index]);
  };
  update();
  addEventListener("scroll", update, { passive: true });
  return () => removeEventListener("scroll", update);
}
