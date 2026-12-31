"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

export default function ProjectVideo({
  src,
  poster,
  label,
}: {
  src: string;
  poster: string;
  label: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  // Set when the visitor presses pause, so scrolling back doesn't restart it.
  const held = useRef(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    held.current = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause();
        else if (!held.current) void video.play().catch(() => {});
      },
      { threshold: 0.2 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        width={1280}
        height={700}
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        aria-label={playing ? "Pause recording" : "Play recording"}
        className="absolute right-0 bottom-0 grid size-11 place-items-center bg-bg text-ink"
        onClick={() => {
          const video = ref.current!;
          held.current = !video.paused;
          if (video.paused) void video.play().catch(() => {});
          else video.pause();
        }}
      >
        {playing ? <Pause size={16} aria-hidden /> : <Play size={16} aria-hidden />}
      </button>
    </>
  );
}
