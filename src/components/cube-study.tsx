"use client";

import { useEffect, useRef, useState } from "react";
import CubeControls from "@/components/cube-controls";
import HeroMark from "@/components/hero-mark";
import type { CubeDrag } from "@/components/noise-cube";
import { cubeDefaults, readCubeSettings, type CubeSettings } from "@/lib/cube-settings";

/** The contour cube, with the controls it was tuned with. */
export default function CubeStudy() {
  const drag = useRef<CubeDrag>({ x: -0.7, y: 1.08 });
  const gesture = useRef({ active: false, x: 0, y: 0 });
  const [tuning, setTuning] = useState(false);
  const [settings, setSettings] = useState<CubeSettings>(cubeDefaults);

  // Saved settings live in the browser, so they load after the first render.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSettings(readCubeSettings());
  }, []);

  const release = () => {
    gesture.current.active = false;
  };

  return (
    <>
      <div
        className="mx-auto aspect-square w-full max-w-[34rem] cursor-grab touch-pan-y active:cursor-grabbing"
        onPointerDown={(event) => {
          gesture.current = { active: true, x: event.clientX, y: event.clientY };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (!gesture.current.active) return;
          drag.current.y += (event.clientX - gesture.current.x) * 0.01;
          drag.current.x += (event.clientY - gesture.current.y) * 0.01;
          gesture.current.x = event.clientX;
          gesture.current.y = event.clientY;
        }}
        onPointerUp={release}
        onPointerCancel={release}
      >
        <HeroMark settings={settings} drag={drag} />
      </div>
      <button
        type="button"
        className="btn-line mt-6 border px-5 py-2.5"
        aria-expanded={tuning}
        aria-controls="cube-controls"
        onClick={() => setTuning((open) => !open)}
      >
        {tuning ? "Close controls" : "Tune the contours"}
      </button>
      {tuning ? (
        <CubeControls settings={settings} onChange={setSettings} onClose={() => setTuning(false)} />
      ) : null}
    </>
  );
}
