"use client";

import { useEffect, useRef } from "react";

export default function ProjectVideo({
  src,
  poster,
  label,
  size = "side",
}: {
  src: string;
  poster: string;
  label: string;
  size?: "side" | "compact";
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const play = () => {
      video.muted = true;
      if (video.ended) video.currentTime = 0;
      void video.play().catch(() => {});
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) play();
        else video.pause();
      },
      { threshold: 0.2 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className={
        size === "compact"
          ? "w-full max-w-64 border border-line bg-surface md:ml-auto"
          : "w-full border border-line bg-surface"
      }
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      autoPlay
      preload="metadata"
      width={1280}
      height={700}
      aria-label={label}
    />
  );
}
