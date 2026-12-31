"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Pause, Play } from "lucide-react";
import ContactForm from "@/components/contact-form";
import { nameWidth } from "@/lib/format";
import { dropGround, groundCss, groundVars, house, wearGround } from "@/lib/ground";
import { projects, site, type Project } from "@/lib/site";
import { mountCubes, type Ground } from "./cubes";

const stops = projects.filter((project) => project.featured);
const others = projects.filter((project) => !project.featured);

const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function Reel({ children }: { children: ReactNode }) {
  const router = useRouter();
  const show = useRef<HTMLDivElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLOListElement>(null);
  const close = useRef<HTMLElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);
  const [live, setLive] = useState(false);
  const [ready, setReady] = useState(false);
  const [ground, setGround] = useState<Ground>("house");

  // Before paint, so arriving from another page never shows the wrong colour.
  useBrowserLayoutEffect(() => {
    wearGround(house);
    // Without motion the page stays as the server sent it: the name, then
    // every project as its own coloured panel.
    setLive(!matchMedia("(prefers-reduced-motion: reduce)").matches);
    return dropGround;
  }, []);

  useEffect(() => {
    if (!live) return wearByPosition(stage.current!, close.current!);

    const unmount = mountCubes({
      show: show.current!,
      pin: pin.current!,
      close: close.current!,
      isPaused: () => pausedRef.current,
      onGround: (next) => {
        setGround(next);
        wearGround(next === "theme" ? null : next === "house" ? house : stops[next]);
      },
      starts: stops.map((project) => project.videoStart ?? 0),
    });
    // Two frames, so the titles are already out of sight when they get to animate.
    let settle = requestAnimationFrame(() => {
      settle = requestAnimationFrame(() => setReady(true));
    });
    // Fetch the recordings once the page is up, so each is ready on arrival.
    const warm = setTimeout(() => {
      for (const video of videos.current) if (video) video.preload = "auto";
    }, 1200);
    return () => {
      unmount();
      clearTimeout(warm);
      cancelAnimationFrame(settle);
    };
  }, [live]);

  function goTo(index: number) {
    const top = show.current!.getBoundingClientRect().top + scrollY;
    const step = (show.current!.offsetHeight - innerHeight * 2) / (stops.length - 1);
    scrollTo({ top: top + innerHeight + step * index });
  }

  function togglePause() {
    pausedRef.current = !paused;
    setPaused(!paused);
  }

  return (
    <div className="reel" data-live={live || undefined} data-ready={ready || undefined}>
      <style>{groundCss(house)}</style>

      <div ref={show} className="show">
        <div ref={pin} className="pin">
          <section className="hero">
            <div className="space">
              <h1 data-name className="hero-name">
                <span>Tomas</span> <span>Leriche</span>
              </h1>
              {stops.map((project, index) => (
                <Cube
                  key={project.slug}
                  project={project}
                  onClick={() => goTo(index)}
                  video={(element) => {
                    videos.current[index] = element;
                  }}
                />
              ))}
              {others.map((project) => (
                <Cube key={project.slug} project={project} extra onClick={() => router.push(`/work/${project.slug}`)} />
              ))}
            </div>
            <div data-foot className="hero-foot">
              <p>{site.role}. I build for the web, and I like when it moves.</p>
              <a
                href="#work"
                className="link-draw"
                onClick={(event) => {
                  if (!live) return;
                  event.preventDefault();
                  goTo(0);
                }}
              >
                See the work
              </a>
            </div>
          </section>

          <ol ref={stage} id="work" className="stage" aria-label="Selected work">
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
                  {live ? null : <Image src={project.poster!} alt="" fill sizes="(min-width: 768px) 64vw, 88vw" />}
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
        </div>
      </div>

      {live && ground !== "theme" ? (
        <button type="button" className="reel-pause" onClick={togglePause}>
          {paused ? <Play size={14} aria-hidden /> : <Pause size={14} aria-hidden />}
          {paused ? "Play motion" : "Pause motion"}
        </button>
      ) : null}

      <div className="reel-between">{children}</div>

      <section ref={close} id="contact" className="close" style={groundVars(house)}>
        <div className="space">
          <h2 data-name className="close-name">
            <span>Let’s</span> <span>talk</span>
          </h2>
          {stops.map((project) => (
            <Cube key={project.slug} project={project} />
          ))}
        </div>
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

/** Decorative: the same projects are listed, linked and focusable further down. */
function Cube({
  project,
  video,
  extra = false,
  onClick,
}: {
  project: Project;
  /** Not in the lineup, and hidden until the script finds room for it. */
  extra?: boolean;
  video?: (element: HTMLVideoElement | null) => void;
  onClick?: () => void;
}) {
  const picture = project.still ?? project.poster!;
  const face = (name: string) => (
    <div data-part={name} className="face">
      <Image src={picture} alt="" fill sizes="280px" />
    </div>
  );
  return (
    <div
      data-cube
      data-extra={extra || undefined}
      hidden={extra}
      className="cube"
      style={groundVars(project)}
      onClick={onClick}
      aria-hidden
    >
      {face("left")}
      {face("right")}
      {face("top")}
      {face("bottom")}
      <div data-part="film" className="face film">
        {video || extra ? (
          <>
            <Image src={project.poster!} alt="" fill sizes={extra ? "280px" : "(min-width: 768px) 64vw, 88vw"} />
            <video ref={video} src={project.video} muted loop playsInline preload="none" tabIndex={-1} />
            <canvas />
          </>
        ) : null}
      </div>
      {face("still")}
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
