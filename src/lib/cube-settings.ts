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
  scale: 3.8,
  frequency: 17.9,
  threshold: 0.53,
  speed: 1.33,
  spin: 0.37,
  size: 1.54,
};

export const CUBE_SETTINGS_KEY = "cube-contours";

export function readCubeSettings(): CubeSettings {
  if (typeof window === "undefined") return cubeDefaults;
  try {
    const raw = window.localStorage.getItem(CUBE_SETTINGS_KEY);
    if (!raw) return cubeDefaults;
    const parsed = JSON.parse(raw) as Partial<CubeSettings>;
    const next = { ...cubeDefaults, ...parsed };
    if (!noiseKinds.includes(next.noise)) next.noise = cubeDefaults.noise;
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
