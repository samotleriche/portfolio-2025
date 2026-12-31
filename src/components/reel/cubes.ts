/**
 * Moves the cubes. Everything on the pinned screen, the name included, is
 * placed from the same eased scroll value in the same frame, so nothing can
 * drift against anything else. Only transforms change while scrolling.
 */

import { createPlayback } from "./playback";

/** Proportions of the recordings. */
export const FRAME = 1280 / 700;

type Float = {
  /** Where the cube appears: 0 is the middle of the name, 1 its right or bottom edge. */
  x: number;
  y: number;
  /** Cube heights in front of (+) or behind (-) the name. */
  z: number;
  size: number;
  pitch: number;
  yaw: number;
};

const f = (x: number, y: number, z: number, size: number, pitch: number, yaw: number): Float => ({
  x, y, z, size, pitch, yaw,
});

/**
 * Resting places, in project order. Cubes overlap the outer edges of the
 * letters and never sit in the middle of them, so the name always reads.
 */
const layouts = {
  hero: {
    wide: [
      f(0, 0.98, 1.3, 1, -16, 28),
      f(-0.46, -0.98, -1.3, 1, 14, 32),
      f(1.13, 0.04, 1.4, 1, -14, -30),
      f(0.62, 1.04, -1.4, 1, -16, -24),
      f(0.5, -0.98, -1.2, 0.9, 12, -34),
    ],
    tall: [
      f(-0.6, -1.12, -1.3, 1.1, 14, 28),
      f(0.42, -1.2, -1.3, 0.85, 14, -26),
      f(0.68, 1.3, 1.3, 1.02, -14, -30),
      f(-0.55, 1.22, -1.3, 0.9, -14, 30),
      f(0.02, 2.05, 1.2, 0.66, -12, -30),
    ],
  },
  close: {
    wide: [
      f(-0.74, 1.16, 1.2, 0.9, -14, 30),
      f(0.45, -0.96, -1.3, 0.9, 14, -28),
      f(0.9, 1.1, 1.2, 1, -12, -32),
      f(-0.38, -0.96, -1.3, 0.9, 14, 30),
      f(0.06, 1.1, -1.3, 0.9, -14, -22),
    ],
    tall: [
      f(-0.72, 1.06, 1.2, 0.68, -14, 28),
      f(0.5, -1.05, -1.3, 0.72, 14, -28),
      f(0.86, 0.94, 1.2, 0.76, -12, -30),
      f(-0.5, -1.05, -1.3, 0.7, 12, 28),
      f(0.08, 1.06, -1.3, 0.6, -10, -20),
    ],
  },
};

/** Page width, without the scrollbar, that has room for every cube. */
const ROOMY = 1200;

/**
 * The other projects, on wide screens: smaller and further back. They aren't
 * part of the lineup, so on scroll they drift off along `out`.
 */
const company: { place: Float; out: [number, number]; from: number }[] = [
  // Pale, so it floats clear of the white letters.
  { place: f(1.24, -0.7, -2.4, 0.66, 12, -32), out: [0.8, -0.2], from: ROOMY },
  // Balances the lower left as soon as the wide layout starts.
  { place: f(-0.74, 1.12, -1.4, 0.86, -14, 26), out: [-0.7, 0.6], from: 0 },
  { place: f(1.24, 1.08, -2.2, 0.7, -14, -28), out: [0.7, 0.5], from: ROOMY },
  { place: f(0.02, -1.12, -2.8, 0.58, 14, 18), out: [-0.1, -0.7], from: ROOMY },
  // Fills the gap under the arm of the T, above the L. A dark cube, so the T stays crisp.
  { place: f(-0.97, -0.26, -2.2, 0.66, 12, 28), out: [-0.5, 0.1], from: ROOMY },
];

export type Ground = number | "house" | "theme";

type Options = {
  show: HTMLElement;
  pin: HTMLElement;
  close: HTMLElement;
  onGround: (ground: Ground) => void;
  /** Where each recording gets interesting, in seconds, for a cube's short turn. */
  starts: number[];
  isPaused: () => boolean;
};

const clamp = (v: number, low = 0, high = 1) => Math.min(high, Math.max(low, v));
const ease = (v: number) => {
  const t = clamp(v);
  return t * t * (3 - 2 * t);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Where the front frame rests. Matches .film-box in _reel.scss. */
function frameBox(vw: number, vh: number) {
  const wide = vw > vh;
  const width = wide ? Math.min(vw * 0.64, vh * 0.54 * FRAME) : Math.min(vw * 0.88, vh * 0.5 * FRAME);
  return { height: width / FRAME, top: wide ? vh * 0.115 : vh * 0.2 };
}

type Cube = ReturnType<typeof readCube>;

function readCube(root: HTMLElement) {
  const part = (name: string) => root.querySelector<HTMLElement>(`[data-part="${name}"]`)!;
  return {
    root,
    film: part("film"), still: part("still"),
    left: part("left"), right: part("right"), top: part("top"), bottom: part("bottom"),
    formed: -1,
    faded: -1,
  };
}

/** Reshapes a cube into a screen: 0 is a cube, 1 is a wide, thin slab. */
function form(cube: Cube, t: number, unit: number, cell: number) {
  if (Math.abs(cube.formed - t) < 0.0005) return;
  cube.formed = t;
  // Side faces are painted at the size they are seen, then scaled to fit, so
  // fine print on them doesn't shimmer.
  const k = unit / cell;
  const wide = mix(1, FRAME, t);
  const deep = mix(1, 0.1, t);
  const front = `translateZ(${(deep * unit) / 2}px)`;
  const crop = ((1 - wide / FRAME) / 2) * 100;
  cube.film.style.transform = front;
  cube.film.style.clipPath = `inset(0 ${crop}%)`;
  // The still lies exactly over the film, so handing over to it shows no seam.
  cube.still.style.transform = `${front} translateZ(0.5px) scale(${k})`;
  cube.still.style.clipPath = cube.film.style.clipPath;
  const half = (wide * unit) / 2;
  cube.right.style.transform = `rotateY(90deg) translateZ(${half}px) scale(${deep * k}, ${k})`;
  cube.left.style.transform = `rotateY(-90deg) translateZ(${half}px) scale(${deep * k}, ${k})`;
  cube.top.style.transform = `rotateX(90deg) translateZ(${unit / 2}px) scale(${wide * k}, ${deep * k})`;
  cube.bottom.style.transform = `rotateX(-90deg) translateZ(${unit / 2}px) scale(${wide * k}, ${deep * k})`;
}

/** Fades the still off the film: as the cube widens, or while the film plays. */
function uncover(cube: Cube, t: number, reveal: number) {
  const opacity = (1 - ease(t * 5)) * (1 - reveal);
  if (cube.faded === opacity) return;
  cube.faded = opacity;
  cube.still.style.opacity = `${opacity}`;
  cube.still.style.visibility = opacity ? "visible" : "hidden";
}

export function mountCubes({ show, pin, close, onGround, starts, isPaused }: Options) {
  const read = (host: Element) =>
    [...host.querySelectorAll<HTMLElement>("[data-cube]")].map(readCube);
  const everyone = read(pin);
  const cubes = everyone.filter(({ root }) => !("extra" in root.dataset));
  const extras = everyone.filter(({ root }) => "extra" in root.dataset);
  const closing = read(close);
  const playback = createPlayback(
    [...cubes, ...extras].map(({ root }, i) => ({
      root,
      video: root.querySelector("video")!,
      canvas: root.querySelector("canvas")!,
      start: starts[i] ?? 0,
    })),
    cubes.length
  );
  const linesOf = (host: Element) => [...host.querySelectorAll<HTMLElement>("[data-name] > span")];
  const lines = linesOf(pin);
  const foot = pin.querySelector<HTMLElement>("[data-foot]")!;
  const stops = cubes.length;

  let vw = 1, vh = 1, perspective = 1, unit = 1, frameY = 0, cubeSize = 1, cell = 1;
  let name = { x: 0, y: 0, w: 1, h: 1 };
  let sign = name;
  let footTop = 0;
  let showTop = 0, step = 1, closeTop = 0;

  /** The box around the letters, from the middle of the first screen of its section. */
  function lettersIn(host: HTMLElement) {
    const from = host.getBoundingClientRect();
    const boxes = linesOf(host).map((line) => {
      line.style.transform = "";
      return line.getBoundingClientRect();
    });
    const left = Math.min(...boxes.map((box) => box.left));
    const right = Math.max(...boxes.map((box) => box.right));
    const top = Math.min(...boxes.map((box) => box.top));
    const bottom = Math.max(...boxes.map((box) => box.bottom));
    return {
      x: (left + right) / 2 - from.left - vw / 2,
      y: (top + bottom) / 2 - from.top - vh / 2,
      w: (right - left) / 2,
      h: (bottom - top) / 2,
    };
  }

  function measure() {
    vw = pin.clientWidth;
    vh = pin.clientHeight;
    perspective = vh * 1.9;
    const box = frameBox(vw, vh);
    unit = box.height;
    frameY = box.top + box.height / 2 - vh / 2;
    cubeSize = vw > vh ? Math.min(vw * 0.1, vh * 0.168) : Math.min(vw * 0.27, vh * 0.135);
    cell = Math.round(cubeSize * 1.1);
    name = lettersIn(pin);
    sign = lettersIn(close);
    footTop = foot.getBoundingClientRect().top - pin.getBoundingClientRect().top - vh / 2;
    showTop = show.getBoundingClientRect().top + scrollY;
    step = Math.max(1, (show.offsetHeight - vh * 2) / (stops - 1));
    closeTop = close.getBoundingClientRect().top + scrollY;
    for (const host of [pin, close]) {
      host.style.setProperty("--unit", `${unit}px`);
      host.style.setProperty("--cell", `${cell}px`);
      host.style.setProperty("--lens", `${perspective}px`);
    }
    for (const cube of [...everyone, ...closing]) cube.formed = -1;
    extras.forEach(({ root }, i) => {
      root.hidden = vw <= vh || vw < company[i].from;
      root.style.setProperty("--unit", `${cell}px`);
    });
  }

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let shown = scrollY;
  let clock = 0;
  let born = 0;
  let last = performance.now();
  let handle = 0;
  let ground: Ground | undefined;

  function float(place: Float, i: number, around: typeof name, floor = Infinity) {
    const drift = clock * 0.55 + i * 1.9;
    const size = cubeSize * place.size;
    const z = place.z * size;
    // Undo perspective so x and y mean where it is seen.
    const lens = (perspective - z) / perspective;
    const near = z > 0 ? 1 : -0.6;
    // Whole cubes stay on screen and off the small print.
    const edge = vw / 2 - size * 0.76;
    const x = clamp(around.x + place.x * around.w, -edge, edge);
    const y = Math.min(around.y + place.y * around.h, floor - size * 0.8);
    return {
      x: (x + pointer.x * 14 * near) * lens,
      y: (y + pointer.y * 10 * near + Math.sin(drift) * size * 0.06) * lens,
      z,
      scale: size / unit,
      pitch: place.pitch + Math.sin(drift * 0.8 + 1) * 5 - pointer.y * 5,
      yaw: place.yaw + Math.cos(drift * 0.7) * 8 + pointer.x * 7,
    };
  }

  const put = (cube: Cube, x: number, y: number, z: number, pitch: number, yaw: number, scale: number) => {
    cube.root.style.transform =
      `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, ${z.toFixed(2)}px) ` +
      `rotateX(${pitch.toFixed(3)}deg) rotateY(${yaw.toFixed(3)}deg) scale3d(${scale}, ${scale}, ${scale})`;
  };

  function frame(now: number) {
    handle = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    born += dt;
    if (!isPaused()) clock += dt;
    // Just enough easing to take the steps out of a mouse wheel.
    shown += (scrollY - shown) * (1 - Math.exp(-dt * 18));
    if (Math.abs(scrollY - shown) < 0.1) shown = scrollY;
    pointer.x += (pointer.tx - pointer.x) * (1 - Math.exp(-dt * 4));
    pointer.y += (pointer.ty - pointer.y) * (1 - Math.exp(-dt * 4));

    const layout = vw > vh ? "wide" : "tall";
    const scrolled = shown - showTop;
    const lined = scrolled / vh;
    const raw = clamp((scrolled - vh) / step, 0, stops - 1);
    const whole = Math.floor(raw);
    const at = whole + ease((raw - whole - 0.12) / 0.76);
    const nearest = Math.round(at);
    const leaving = scrolled - vh - step * (stops - 1);

    const next: Ground =
      shown + vh * 0.5 > closeTop || lined < 0.55 ? "house" : leaving > vh * 0.55 ? "theme" : nearest;
    if (next !== ground) onGround((ground = next));
    const settled = born > 1.8;
    playback.update({
      dt,
      paused: isPaused(),
      arrived: lined > 0.8 && leaving < vh * 0.7 ? nearest : null,
      floating: settled && lined <= 0.08,
      lining: settled && lined > 0.08 && lined <= 0.8,
    });

    if (leaving < vh * 1.05) {
      // The two lines part like a curtain and leave the stage to the work.
      const part = ease(lined / 0.62) * vw * 1.02;
      lines.forEach((line, i) => {
        line.style.transform = `translate3d(${i ? part : -part}px, 0, 0)`;
      });
      const dim = clamp(1 - lined * 4);
      foot.style.opacity = `${dim}`;
      foot.style.visibility = dim ? "visible" : "hidden";
      const pitch = unit * (FRAME + 0.1);

      cubes.forEach((cube, i) => {
        const pose = float(layouts.hero[layout][i], i, name, layout === "tall" ? footTop : undefined);
        const t = ease(lined * 1.22 - i * 0.055);
        const off = i - at;
        const turn = clamp(off, -1.4, 1.4);
        const enter = 1 - Math.pow(1 - clamp((born - 0.15 - i * 0.09) / 0.9), 4);
        cube.root.style.visibility = Math.abs(off) > 2.2 && t === 1 ? "hidden" : "visible";
        form(cube, t, unit, cell);
        uncover(cube, t, playback.reveal[i]);
        put(
          cube,
          mix(pose.x, off * pitch, t),
          // Cubes above the name dip on their way across, clear of the menu.
          mix(pose.y, frameY, t) + (pose.y < 0 ? Math.sin(t * Math.PI) * vh * 0.1 : 0),
          mix(pose.z, -unit * 0.05 - Math.abs(turn) * unit * 0.16, t),
          mix(pose.pitch, 0, t),
          mix(pose.yaw, -turn * 16, t),
          mix(pose.scale * enter, 1, t)
        );
      });
    }

    const gone = ease(lined / 0.6);
    extras.forEach((cube, i) => {
      if (cube.root.hidden) return;
      cube.root.style.visibility = gone === 1 ? "hidden" : "visible";
      if (gone === 1) return;
      const { place, out } = company[i];
      const pose = float(place, i + 7, name, footTop);
      const enter = 1 - Math.pow(1 - clamp((born - 0.6 - i * 0.09) / 0.9), 4);
      form(cube, 0, cell, cell);
      uncover(cube, 0, playback.reveal[cubes.length + i]);
      put(
        cube,
        pose.x + out[0] * gone * vw,
        pose.y + out[1] * gone * vh,
        pose.z,
        pose.pitch,
        pose.yaw + out[0] * gone * 90,
        ((pose.scale * unit) / cell) * enter
      );
    });

    if (shown + vh > closeTop) {
      closing.forEach((cube, i) => {
        const pose = float(layouts.close[layout][i], i + 5, sign);
        form(cube, 0, unit, cell);
        put(cube, pose.x, pose.y, pose.z, pose.pitch, pose.yaw, pose.scale);
      });
    }
  }

  const onPointer = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    pointer.tx = (event.clientX / vw) * 2 - 1;
    pointer.ty = (event.clientY / vh) * 2 - 1;
  };
  addEventListener("pointermove", onPointer, { passive: true });
  const resize = new ResizeObserver(measure);
  resize.observe(document.body);
  resize.observe(pin);
  measure();
  shown = scrollY;
  handle = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(handle);
    playback.stop();
    resize.disconnect();
    removeEventListener("pointermove", onPointer);
  };
}
