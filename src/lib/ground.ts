import type { Project } from "@/lib/site";

type Pair = Pick<Project, "ground" | "ink">;

/** The site's own colour, used where the name is and where it signs off. */
export const house: Pair = { ground: "#2f3bff", ink: "#ffffff" };

const tokens = ({ ground, ink }: Pair) =>
  ({ "--bg": ground, "--ink": ink, "--accent": ink, "--accent-ink": ground }) as const;

/**
 * Server-side: colours a page before it paints, so nothing flashes. Once
 * wearGround() has run it is in charge, and this steps aside.
 */
export function groundCss(pair: Pair) {
  const body = Object.entries(tokens(pair)).map(([key, value]) => `${key}:${value}`).join(";");
  const unworn = "html:root:not([data-ground])";
  return `${unworn}{${body}}${unworn} .theme-toggle{display:none}`;
}

/** Client-side: dresses the whole page, nav and form included. */
export function wearGround(pair: Pair | null) {
  const root = document.documentElement;
  for (const [key, value] of Object.entries(tokens(pair ?? house))) {
    if (pair) root.style.setProperty(key, value);
    else root.style.removeProperty(key);
  }
  root.dataset.ground = pair ? "worn" : "theme";
}

/** Hands the colours back to the theme when a page unmounts. */
export function dropGround() {
  wearGround(null);
  delete document.documentElement.dataset.ground;
}

export const groundVars = (pair: Pair) =>
  ({ "--own-bg": pair.ground, "--own-ink": pair.ink }) as React.CSSProperties;
