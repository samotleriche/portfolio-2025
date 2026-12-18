"use client";

import {
  clearCubeSettings,
  cubeDefaults,
  noiseKinds,
  writeCubeSettings,
  type CubeSettings,
  type NoiseKind,
} from "@/lib/cube-settings";

type NumberSetting = {
  [Key in keyof CubeSettings]: CubeSettings[Key] extends number ? Key : never;
}[keyof CubeSettings];

const fields: {
  key: NumberSetting;
  label: string;
  min: number;
  max: number;
  step: number;
}[] = [
  { key: "scale", label: "Noise scale", min: 0, max: 40, step: 0.1 },
  { key: "frequency", label: "Line frequency", min: 0, max: 70, step: 0.1 },
  { key: "threshold", label: "Threshold", min: 0, max: 2, step: 0.01 },
  { key: "speed", label: "Drift", min: 0, max: 2, step: 0.01 },
  { key: "spin", label: "Spin", min: 0, max: 1.2, step: 0.01 },
  { key: "size", label: "Size", min: 0.8, max: 1.56, step: 0.01 },
];

const noiseLabels: Record<NoiseKind, string> = {
  perlin: "Perlin",
  simplex: "Simplex",
  value: "Value",
};

function formatValue(key: NumberSetting, value: number) {
  if (key === "frequency" || key === "scale") return value.toFixed(1);
  return value.toFixed(2);
}

export default function CubeControls({
  settings,
  onChange,
  onClose,
}: {
  settings: CubeSettings;
  onChange: (settings: CubeSettings) => void;
  onClose: () => void;
}) {
  function update(key: NumberSetting, value: number) {
    const next = { ...settings, [key]: value };
    writeCubeSettings(next);
    onChange(next);
  }

  function setNoise(noise: NoiseKind) {
    const next = { ...settings, noise };
    writeCubeSettings(next);
    onChange(next);
  }

  function reset() {
    clearCubeSettings();
    onChange(cubeDefaults);
  }

  return (
    <aside
      id="cube-controls"
      className="fixed top-[var(--h-navbar)] bottom-0 left-0 z-40 flex w-[min(24rem,calc(100vw-7rem))] flex-col border-r border-line bg-bg/95 backdrop-blur-xl"
    >
      <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4">
        <p className="text-sm text-muted">Contour noise</p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={reset}
            className="btn-line rounded-full border border-line px-3 py-1 text-sm text-ink"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={onClose}
            className="btn-line rounded-full border border-line px-3 py-1 text-sm text-ink"
          >
            Close
          </button>
        </div>
      </div>
      <form
        className="min-h-0 flex-1 overflow-y-auto px-5 py-5"
        onSubmit={(event) => event.preventDefault()}
      >
        <div className="space-y-4">
          <div>
            <span className="text-sm text-ink">Noise</span>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {noiseKinds.map((kind) => {
                const active = settings.noise === kind;
                return (
                  <button
                    key={kind}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setNoise(kind)}
                    className={
                      active
                        ? "rounded-full bg-accent px-2 py-1.5 text-sm text-accent-ink"
                        : "btn-line rounded-full border border-line px-2 py-1.5 text-sm text-ink"
                    }
                  >
                    {noiseLabels[kind]}
                  </button>
                );
              })}
            </div>
          </div>
          {fields.map((field) => (
            <label key={field.key} className="block">
              <span className="flex items-baseline justify-between gap-4 text-sm">
                <span className="text-ink">{field.label}</span>
                <span className="font-mono text-xs text-faint">
                  {formatValue(field.key, settings[field.key])}
                </span>
              </span>
              <input
                className="mt-1.5 w-full accent-accent"
                type="range"
                min={field.min}
                max={field.max}
                step={field.step}
                value={settings[field.key]}
                onChange={(event) =>
                  update(field.key, Number(event.target.value))
                }
              />
            </label>
          ))}
        </div>
      </form>
    </aside>
  );
}
