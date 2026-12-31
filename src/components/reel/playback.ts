/**
 * Decides which recording plays. One at a time: the project on screen, or in
 * the hero the cube being pointed at, or else each project of the lineup in
 * turn. Cubes outside the lineup only play, and only load, when pointed at.
 */

/** Seconds a cube plays before the next one takes over. */
const TURN = 4.5;
/** Seconds to wait for a recording that won't start before moving on. */
const PATIENCE = 4;

type Player = {
  root: HTMLElement;
  video: HTMLVideoElement;
  canvas: HTMLCanvasElement;
  start: number;
};

/**
 * Paints a recording onto a canvas, once per recorded frame. Chrome drops the
 * whole page to the recording's 30 frames a second while a video element is
 * showing, which makes scrolling stutter; a canvas doesn't trigger that.
 * Returns a fallback painter for browsers that don't announce video frames.
 */
function project({ video, canvas }: Player, signal: AbortSignal) {
  const pen = canvas.getContext("2d");
  const paint = () => {
    if (!pen || video.readyState < 2) return;
    if (canvas.width !== video.videoWidth) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
    }
    pen.drawImage(video, 0, 0);
  };
  if (!("requestVideoFrameCallback" in video)) return paint;
  let handle = 0;
  const next = () => {
    paint();
    handle = video.requestVideoFrameCallback(next);
  };
  handle = video.requestVideoFrameCallback(next);
  signal.addEventListener("abort", () => video.cancelVideoFrameCallback(handle));
  return null;
}

type Moment = {
  dt: number;
  paused: boolean;
  /** The project filling the screen, if one has arrived. */
  arrived: number | null;
  /** The cubes are floating around the name. */
  floating: boolean;
  /** The cubes are on their way to becoming screens. */
  lining: boolean;
};

export function createPlayback(players: Player[], lineup: number) {
  /** How far each cube has faded from its still to its recording. */
  const reveal = players.map(() => 0);
  const retry = players.map(() => 0);
  const off = new AbortController();
  const paint = players.map((player) => project(player, off.signal));
  let active: number | null = null;
  let hovered: number | null = null;
  let arrivedBefore: number | null = null;
  let turn = 0;
  let last = 0;
  let played = 0;
  let waited = 0;
  let clock = 0;

  function play(index: number) {
    retry[index] = clock + 1;
    // A refused play (low power mode, a sleeping tab) is tried again each
    // second, and on the next tap, which is when a strict browser allows it.
    players[index].video.play().catch(() => {});
  }

  players.forEach(({ root }, index) => {
    const mouse = (event: PointerEvent) => event.pointerType === "mouse";
    root.addEventListener(
      "pointerenter",
      (event) => {
        if (mouse(event)) hovered = index;
      },
      { signal: off.signal }
    );
    root.addEventListener(
      "pointerleave",
      (event) => {
        if (mouse(event) && hovered === index) hovered = null;
      },
      { signal: off.signal }
    );
  });
  addEventListener(
    "pointerdown",
    () => {
      if (active !== null && players[active].video.paused) play(active);
    },
    { signal: off.signal }
  );

  function update({ dt, paused, arrived, floating, lining }: Moment) {
    clock += dt;
    if (paused) {
      active = null;
      for (const { video } of players) if (!video.paused) video.pause();
    } else {
      if (floating && hovered !== null) {
        // The turn moves with the pointer, so leaving a cube doesn't cut it off.
        turn = hovered;
        if (hovered < lineup) last = hovered;
        played = waited = 0;
      } else if (floating && (played > TURN || waited > PATIENCE)) {
        turn = last = (last + 1) % lineup;
        played = waited = 0;
      }
      // The first project starts rolling as the cubes line up behind it.
      active = arrived ?? (floating ? turn : lining ? 0 : null);
    }

    players.forEach(({ video, start }, index) => {
      if (index === active) {
        // Each project opens at its beginning, unless it was already rolling.
        if (arrived === index && arrivedBefore !== index && video.paused) video.currentTime = 0;
        if (video.paused && clock > retry[index]) {
          if (floating && start && reveal[index] === 0) video.currentTime = start;
          play(index);
        }
      }
      const rolling = index === active && !video.paused && !video.seeking && video.readyState >= 2;
      if (rolling) paint[index]?.();
      if (index === active && floating) {
        if (rolling) played += dt;
        else waited += dt;
      }
      // Pausing holds the picture where it is instead of fading it away.
      if (!paused) {
        const goal = rolling ? 1 : 0;
        reveal[index] += (goal - reveal[index]) * (1 - Math.exp(-dt * 6));
        if (Math.abs(goal - reveal[index]) < 0.01) reveal[index] = goal;
        if (index !== active && !video.paused && (arrived !== null || reveal[index] === 0)) video.pause();
      }
    });
    if (!paused) arrivedBefore = arrived;
  }

  return { reveal, update, stop: () => off.abort() };
}
