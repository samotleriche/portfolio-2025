"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type RefObject,
} from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import NoiseCube, { type CubeDrag } from "@/components/noise-cube";
import type { CubeSettings } from "@/lib/cube-settings";

function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    if (!gl) return false;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

let webglSupport: boolean | undefined;

function readWebGLSupport() {
  webglSupport ??= hasWebGL();
  return webglSupport ? "yes" : "no";
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  return reduced;
}

function FlatMark() {
  return (
    <div className="grid h-full w-full place-items-center">
      <div className="size-40 bg-[conic-gradient(from_200deg,#2f6bff,#3dce6a,#f2d24a,#f24b7a,#7a3ec8,#2f6bff)]" />
    </div>
  );
}

export function CubeStage({
  settings,
  drag,
  reduced = false,
  paused = false,
}: {
  settings: CubeSettings;
  drag?: RefObject<CubeDrag>;
  reduced?: boolean;
  paused?: boolean;
}) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={paused ? "demand" : "always"}
      camera={{ position: [0, 0, 4.6], fov: 34 }}
      gl={{ alpha: true, antialias: true }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
        gl.toneMapping = THREE.NoToneMapping;
      }}
    >
      <NoiseCube settings={settings} reduced={reduced} drag={drag} />
    </Canvas>
  );
}

export default function HeroMark({
  settings,
  drag,
}: {
  settings: CubeSettings;
  drag: RefObject<CubeDrag>;
}) {
  const root = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const webgl = useSyncExternalStore(
    () => () => {},
    readWebGLSupport,
    () => "pending"
  );
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={root} className="h-full w-full" aria-hidden>
      {webgl === "no" ? (
        <FlatMark />
      ) : webgl === "yes" ? (
        <CubeStage
          settings={settings}
          drag={drag}
          reduced={reduced}
          paused={!visible}
        />
      ) : null}
    </div>
  );
}
