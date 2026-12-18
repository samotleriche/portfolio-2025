export const noiseKinds = ["perlin", "simplex", "value"] as const;

export type NoiseKind = (typeof noiseKinds)[number];

export type CubeSettings = {
  noise: NoiseKind;
  scale: number;
  frequency: number;
  threshold: number;
  speed: number;
  spin: number;
  size: number;
};

export const cubeDefaults: CubeSettings = {
  noise: "perlin",
  scale: 2.2,
  frequency: 20.2,
  threshold: 0.37,
  speed: 0.74,
  spin: 0.21,
  size: 1.56,
};

export const CUBE_SETTINGS_KEY = "cube-contours";
const SPIN_SLOWDOWN_KEY = "cube-spin-slower";

export function readCubeSettings(): CubeSettings {
  if (typeof window === "undefined") return cubeDefaults;
  try {
    const raw = window.localStorage.getItem(CUBE_SETTINGS_KEY);
    if (!raw) return cubeDefaults;
    const parsed = JSON.parse(raw) as Partial<CubeSettings>;
    const next = { ...cubeDefaults, ...parsed };
    if (!noiseKinds.includes(next.noise)) next.noise = cubeDefaults.noise;
    if (
      typeof parsed.spin === "number" &&
      window.localStorage.getItem(SPIN_SLOWDOWN_KEY) !== "1"
    ) {
      window.localStorage.setItem(SPIN_SLOWDOWN_KEY, "1");
      next.spin = Math.round(parsed.spin * 0.8 * 100) / 100;
      writeCubeSettings(next);
    }
    return next;
  } catch {
    return cubeDefaults;
  }
}

export function writeCubeSettings(settings: CubeSettings) {
  window.localStorage.setItem(CUBE_SETTINGS_KEY, JSON.stringify(settings));
}

export function clearCubeSettings() {
  window.localStorage.removeItem(CUBE_SETTINGS_KEY);
}
